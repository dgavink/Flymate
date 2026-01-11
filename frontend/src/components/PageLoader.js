import React from 'react';

const PageLoader = ({ isVisible }) => {
  if (!isVisible) return null;

  return (
    <div className="page-loader">
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Lexend:wght@100..900&family=Outfit:wght@100..900&display=swap');
        
        .page-loader {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, rgba(75, 128, 201, 0.95) 0%, rgba(112, 147, 190, 0.95) 30%, rgba(127, 167, 211, 0.95) 70%, rgba(49, 130, 206, 0.95) 100%);
          backdrop-filter: blur(20px);
          z-index: 9999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          animation: fadeIn 0.3s ease-in-out;
        }

        .loading-content {
          text-align: center;
          color: white;
        }

        .flight-animation {
          position: relative;
          width: 300px;
          height: 100px;
          margin-bottom: 2rem;
          overflow: hidden;
        }

        .flight-path {
          position: absolute;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%);
          top: 50%;
          transform: translateY(-50%);
          animation: pathGlow 2s ease-in-out infinite;
        }

        .flying-plane {
          position: absolute;
          font-size: 2rem;
          color: white;
          top: 50%;
          transform: translateY(-50%);
          animation: flyAcross 2s ease-in-out infinite;
        }


        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes flyAcross {
          0% { 
            left: -40px; 
            transform: translateY(-50%) rotate(-5deg) scale(0.8);
            opacity: 0;
          }
          10% { 
            opacity: 1; 
            transform: translateY(-50%) rotate(0deg) scale(1);
          }
          50% { 
            left: 50%; 
            transform: translateX(-50%) translateY(-50%) rotate(3deg) scale(1.1);
          }
          90% { 
            opacity: 1; 
            transform: translateY(-50%) rotate(0deg) scale(1);
          }
          100% { 
            left: calc(100% + 40px); 
            transform: translateY(-50%) rotate(5deg) scale(0.8);
            opacity: 0;
          }
        }

        @keyframes pathGlow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.8; }
        }


        /* Responsive design */
        @media (max-width: 768px) {
          .flight-animation {
            width: 250px;
            height: 80px;
          }

          .flying-plane {
            font-size: 1.5rem;
          }
        }

        @media (max-width: 480px) {
          .flight-animation {
            width: 200px;
            height: 60px;
          }

          .flying-plane {
            font-size: 1.2rem;
          }
        }
      `}</style>
      
      <div className="loading-content">
        <div className="flight-animation">
          <div className="flight-path"></div>
          <i className="fas fa-plane flying-plane"></i>
        </div>
        
      </div>
    </div>
  );
};

export default PageLoader;