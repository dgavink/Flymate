import React, { createContext, useContext, useReducer, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

const initialState = {
  user: null,
  token: null,
  refreshToken: null,
  isAuthenticated: false,
  loading: true,
  error: null
};

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, loading: true, error: null };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        refreshToken: action.payload.refreshToken,
        isAuthenticated: true,
        loading: false,
        error: null
      };
    case 'LOGIN_FAILURE':
      return {
        ...state,
        user: null,
        token: null,
        refreshToken: null,
        isAuthenticated: false,
        loading: false,
        error: action.payload
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        token: null,
        refreshToken: null,
        isAuthenticated: false,
        loading: false,
        error: null
      };
    case 'TOKEN_REFRESH':
      return {
        ...state,
        token: action.payload.token,
        refreshToken: action.payload.refreshToken
      };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Set up axios interceptors
  useEffect(() => {
    // Request interceptor to add token to headers
    const requestInterceptor = axios.interceptors.request.use(
      (config) => {
        if (state.token) {
          config.headers.Authorization = `Bearer ${state.token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor to handle token refresh
    const responseInterceptor = axios.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry && state.refreshToken) {
          originalRequest._retry = true;

          try {
            const response = await axios.post('/api/auth/refresh', {
              refreshToken: state.refreshToken
            });

            if (response.data.success) {
              const { token, refreshToken } = response.data;
              
              dispatch({
                type: 'TOKEN_REFRESH',
                payload: { token, refreshToken }
              });

              // Store new tokens
              localStorage.setItem('token', token);
              localStorage.setItem('refreshToken', refreshToken);

              // Retry original request with new token
              originalRequest.headers.Authorization = `Bearer ${token}`;
              return axios(originalRequest);
            }
          } catch (refreshError) {
            // Refresh failed, logout user
            logout();
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      }
    );

    return () => {
      axios.interceptors.request.eject(requestInterceptor);
      axios.interceptors.response.eject(responseInterceptor);
    };
  }, [state.token, state.refreshToken]);

  // Check for existing session on app load
  useEffect(() => {
    const checkAuthState = async () => {
      try {
        const token = localStorage.getItem('token');
        const refreshToken = localStorage.getItem('refreshToken');
        const userData = localStorage.getItem('user');

        if (token && refreshToken && userData) {
          const user = JSON.parse(userData);
          
          // Verify token is still valid
          try {
            await axios.get(`/api/auth/profile/${user.userId}`, {
              headers: { Authorization: `Bearer ${token}` }
            });

            dispatch({
              type: 'LOGIN_SUCCESS',
              payload: { user, token, refreshToken }
            });
          } catch (error) {
            // Token invalid, try to refresh
            try {
              const response = await axios.post('/api/auth/refresh', {
                refreshToken
              });

              if (response.data.success) {
                const newTokens = {
                  token: response.data.token,
                  refreshToken: response.data.refreshToken
                };

                localStorage.setItem('token', newTokens.token);
                localStorage.setItem('refreshToken', newTokens.refreshToken);

                dispatch({
                  type: 'LOGIN_SUCCESS',
                  payload: { user, ...newTokens }
                });
              } else {
                throw new Error('Refresh failed');
              }
            } catch (refreshError) {
              // Both token and refresh failed, clear storage
              localStorage.removeItem('token');
              localStorage.removeItem('refreshToken');
              localStorage.removeItem('user');
              dispatch({ type: 'SET_LOADING', payload: false });
            }
          }
        } else {
          dispatch({ type: 'SET_LOADING', payload: false });
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };

    checkAuthState();
  }, []);

  const login = async (credentials) => {
    dispatch({ type: 'LOGIN_START' });

    try {
      const response = await axios.post('/api/auth/login', credentials);

      if (response.data.success) {
        const { userId, firstName, lastName, email, token, refreshToken } = response.data;
        const user = { userId, firstName, lastName, email };

        // Store in localStorage
        localStorage.setItem('token', token);
        localStorage.setItem('refreshToken', refreshToken);
        localStorage.setItem('user', JSON.stringify(user));

        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: { user, token, refreshToken }
        });

        return { success: true };
      } else {
        dispatch({
          type: 'LOGIN_FAILURE',
          payload: response.data.message
        });
        return { success: false, message: response.data.message };
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed. Please try again.';
      dispatch({
        type: 'LOGIN_FAILURE',
        payload: message
      });
      return { success: false, message };
    }
  };

  const signup = async (userData) => {
    dispatch({ type: 'LOGIN_START' });

    try {
      const response = await axios.post('/api/auth/signup', userData);

      if (response.data.success) {
        // For signup, don't store tokens yet - user needs to verify email first
        dispatch({ type: 'SET_LOADING', payload: false });
        return { 
          success: true, 
          message: response.data.message,
          needsVerification: true,
          email: userData.email 
        };
      } else {
        dispatch({
          type: 'LOGIN_FAILURE',
          payload: response.data.message
        });
        return { success: false, message: response.data.message };
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed. Please try again.';
      dispatch({
        type: 'LOGIN_FAILURE',
        payload: message
      });
      return { success: false, message };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    dispatch({ type: 'LOGOUT' });
  };

  const value = {
    ...state,
    login,
    signup,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;