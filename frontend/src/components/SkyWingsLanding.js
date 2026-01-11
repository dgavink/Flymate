import React, { useState, useEffect } from 'react';

const FlightBookingLanding = () => {
  const [headerBg, setHeaderBg] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHeaderBg(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen">
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Lexend:wght@100..900&family=Outfit:wght@100..900&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: "Lexend", -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          line-height: 1.6;
          overflow-x: hidden;
        }

        .header {
          position: fixed;
          top: 0;
          width: 100%;
          background: ${headerBg ? 'rgba(255, 255, 255, 0.95)' : 'transparent'};
          backdrop-filter: blur(10px);
          z-index: 1000;
          padding: 1rem 0;
          transition: all 0.3s ease;
        }

        .nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
        }

        .logo {
          height: 70px;
          cursor: pointer;
        }

        .logo img {
          height: 100%;
          width: auto;
          object-fit: contain;
        }

        .nav-links {
          display: flex;
          list-style: none;
          gap: 2rem;
        }

        .nav-link {
          color: ${headerBg ? '#4a5568' : 'rgba(255,255,255,0.9)'};
          font-weight: 500;
          cursor: pointer;
          transition: color 0.3s ease;
          font-size: 0.9rem;
        }

        .nav-link:hover {
          color: ${headerBg ? '#2b6cb0' : 'white'};
        }

        .nav-buttons {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .login-btn {
          background: transparent;
          color: ${headerBg ? '#2b6cb0' : 'white'};
          border: 2px solid ${headerBg ? '#2b6cb0' : 'white'};
          padding: 0.5rem 1.5rem;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.9rem;
        }

        .login-btn:hover {
          background: ${headerBg ? '#2b6cb0' : 'white'};
          color: ${headerBg ? 'white' : '#2b6cb0'};
        }

        .signup-btn {
          background: #2b6cb0;
          color: white;
          border: 2px solid #2b6cb0;
          padding: 0.5rem 1.5rem;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.9rem;
        }

        .signup-btn:hover {
          background: #1a365d;
          border-color: #1a365d;
          transform: translateY(-1px);
        }

        /* Hero Section with Background Image */
        .hero {
          min-height: 100vh;
          background: 
            linear-gradient(135deg, rgba(26, 54, 93, 0.8) 0%, rgba(44, 82, 130, 0.7) 30%, rgba(43, 108, 176, 0.6) 70%, rgba(49, 130, 206, 0.8) 100%),
            url('/images/landingbg.jpg') center center/cover no-repeat;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
        }


        .hero::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 30%;
          background: linear-gradient(to top, rgba(26,54,93,0.8), transparent);
        }

        .hero-content {
          position: relative;
          z-index: 2;
          color: white;
          text-align: center;
          max-width: 1000px;
          margin: 0 auto;
          padding: 0 40px;
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
          line-height: 1.1;
          animation: fadeInUp 1s ease 0.3s both;
        }

        .hero-subtitle {
          font-size: 1.3rem;
          margin-bottom: 3rem;
          opacity: 0.95;
          font-weight: 300;
          animation: fadeInUp 1s ease 0.5s both;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
          animation: fadeInUp 1s ease 0.7s both;
        }

        .btn-primary {
          background: white;
          color: #1a365d;
          padding: 0.8rem 2rem;
          border: none;
          border-radius: 6px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0,0,0,0.3);
        }

        .btn-secondary {
          background: transparent;
          color: white;
          padding: 0.8rem 2rem;
          border: 2px solid rgba(255, 255, 255, 0.7);
          border-radius: 6px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: white;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Section Styling */
        .section {
          padding: 5rem 0;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
        }

        .section-title {
          text-align: center;
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
          color: #1a202c;
          line-height: 1.2;
        }

        .section-subtitle {
          text-align: center;
          font-size: 1.1rem;
          color: #4a5568;
          margin-bottom: 4rem;
          max-width: 700px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.6;
        }

        /* What is Section - 3 Cards Layout */
        .what-is-section {
          background: white;
        }

        .what-is-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-top: 3rem;
        }

        .what-is-card {
          background: white;
          padding: 2rem;
          border-radius: 8px;
          text-align: center;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          border: 1px solid #e2e8f0;
          position: relative;
        }

        .what-is-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 4px;
          background: #2b6cb0;
          border-radius: 0 0 4px 4px;
        }

        .card-icon {
          width: 60px;
          height: 60px;
          background: #2b6cb0;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          color: white;
          font-size: 1.5rem;
        }

        .card-title {
          font-size: 1.2rem;
          font-weight: 600;
          margin-bottom: 0.8rem;
          color: #1a202c;
        }

        .card-description {
          color: #4a5568;
          font-size: 0.95rem;
        }

        /* Components Section - Blue Cards */
        .components-section {
          background: #f7fafc;
        }

        .components-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-top: 3rem;
        }

        .component-card {
          background: #2b6cb0;
          color: white;
          padding: 1.8rem;
          border-radius: 8px;
          text-align: center;
        }

        .component-title {
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 0.8rem;
          line-height: 1.3;
        }

        .component-description {
          font-size: 0.9rem;
          opacity: 0.9;
        }

        /* Systems Connect - Arrow Flow */
        .connect-section {
          background: white;
        }

        .connect-flow {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin-top: 3rem;
          flex-wrap: wrap;
        }

        .connect-step {
          background: #e2e8f0;
          padding: 2rem;
          border-radius: 8px;
          text-align: center;
          min-width: 280px;
          position: relative;
        }

        .connect-step:not(:last-child)::after {
          content: '▶';
          position: absolute;
          right: -1.5rem;
          top: 50%;
          transform: translateY(-50%);
          color: #2b6cb0;
          font-size: 1.5rem;
          z-index: 1;
        }

        .connect-icon {
          width: 50px;
          height: 50px;
          background: #2b6cb0;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1rem;
          color: white;
        }

        .connect-title {
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: #1a202c;
        }

        .connect-description {
          font-size: 0.9rem;
          color: #4a5568;
        }

        /* Journey Steps - Numbered */
        .journey-section {
          background: #f7fafc;
        }

        .journey-steps {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          margin-top: 3rem;
        }

        .journey-step {
          text-align: left;
          padding: 1.5rem 0;
        }

        .step-number {
          font-size: 2.5rem;
          font-weight: 700;
          color: #2b6cb0;
          margin-bottom: 0.5rem;
          line-height: 1;
        }

        .step-title {
          font-size: 1.3rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: #1a202c;
        }

        .step-description {
          color: #4a5568;
          font-size: 0.95rem;
        }

        /* Features List */
        .features-section {
          background: white;
        }

        .features-list {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem 3rem;
          margin-top: 3rem;
          max-width: 800px;
          margin-left: auto;
          margin-right: auto;
        }

        .feature-item {
          display: flex;
          align-items: center;
          padding: 0.8rem 0;
          font-size: 1rem;
        }

        .feature-bullet {
          width: 8px;
          height: 8px;
          background: #2b6cb0;
          border-radius: 50%;
          margin-right: 1rem;
          flex-shrink: 0;
        }

        .features-bottom-text {
          text-align: center;
          margin-top: 3rem;
          font-size: 1rem;
          color: #4a5568;
          font-style: italic;
        }

        /* Benefits Section */
        .benefits-section {
          background: #f7fafc;
        }

        .benefits-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          margin-top: 3rem;
        }

        .benefit-card {
          background: white;
          padding: 2rem;
          border-radius: 8px;
          border-left: 4px solid #2b6cb0;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
        }

        .benefit-title {
          font-size: 1.3rem;
          font-weight: 600;
          margin-bottom: 1rem;
          color: #1a202c;
        }

        .benefit-description {
          color: #4a5568;
        }

        .quote-section {
          margin-top: 3rem;
          background: #2b6cb0;
          color: white;
          padding: 2rem;
          border-radius: 8px;
          text-align: center;
          font-style: italic;
          line-height: 1.6;
        }

        /* Trends Section - Numbered Cards */
        .trends-section {
          background: white;
        }

        .trends-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
          margin-top: 3rem;
        }

        .trend-card {
          background: #e6f3ff;
          padding: 2rem;
          border-radius: 8px;
          position: relative;
        }

        .trend-number {
          position: absolute;
          top: -15px;
          left: 2rem;
          width: 40px;
          height: 40px;
          background: #2b6cb0;
          color: white;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 1.2rem;
        }

        .trend-title {
          font-size: 1.2rem;
          font-weight: 600;
          margin: 1rem 0 0.5rem;
          color: #1a202c;
        }

        .trend-description {
          color: #4a5568;
          font-size: 0.95rem;
        }

        /* CTA Section */
        .cta-section {
          background: linear-gradient(135deg, #1a365d 0%, #2c5282 30%, #2b6cb0 70%, #3182ce 100%);
          color: white;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .cta-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400"><circle cx="100" cy="100" r="3" fill="rgba(255,255,255,0.3)"/><circle cx="300" cy="150" r="2" fill="rgba(255,255,255,0.2)"/><circle cx="500" cy="80" r="4" fill="rgba(255,255,255,0.4)"/><circle cx="700" cy="200" r="2" fill="rgba(255,255,255,0.3)"/><circle cx="900" cy="120" r="3" fill="rgba(255,255,255,0.2)"/><circle cx="1100" cy="180" r="2" fill="rgba(255,255,255,0.3)"/><path d="M50,200 Q200,150 350,180 T650,200 T950,190 T1150,200" stroke="rgba(255,255,255,0.1)" stroke-width="1" fill="none"/></svg>') repeat;
          opacity: 0.6;
        }

        .cta-content {
          position: relative;
          z-index: 2;
        }

        .cta-title {
          font-size: 2.8rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .cta-subtitle {
          font-size: 1.4rem;
          margin-bottom: 1.5rem;
          font-weight: 400;
        }

        .cta-description {
          font-size: 1rem;
          margin-bottom: 1rem;
          opacity: 0.9;
        }

        /* Footer */
        .footer {
          background: #1a202c;
          color: #a0aec0;
          padding: 2rem 0;
          text-align: center;
          font-size: 0.9rem;
        }

        .footer-brand {
          position: absolute;
          bottom: 1rem;
          right: 1rem;
          background: #1a365d;
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .nav-links {
            display: none;
          }
          
          .nav-buttons {
            gap: 0.5rem;
          }
          
          .login-btn,
          .signup-btn {
            padding: 0.4rem 1rem;
            font-size: 0.8rem;
          }
          
          .hero-title {
            font-size: 2.2rem;
          }
          
          .what-is-grid,
          .components-grid {
            grid-template-columns: 1fr;
          }
          
          .journey-steps {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .features-list {
            grid-template-columns: 1fr;
          }
          
          .benefits-grid,
          .trends-grid {
            grid-template-columns: 1fr;
          }
          
          .connect-flow {
            flex-direction: column;
          }
          
          .connect-step:not(:last-child)::after {
            content: '▼';
            bottom: -1.5rem;
            right: 50%;
            transform: translateX(50%);
            top: auto;
          }
        }
      `}</style>

      {/* Header */}
      <header className="header">
        <nav className="nav">
          <div className="logo">
            <img src="/images/logo2.png" alt="Flymate Logo" />
          </div>
          <ul className="nav-links">
            <li className="nav-link" onClick={() => scrollToSection('home')}>Home</li>
            <li className="nav-link" onClick={() => scrollToSection('features')}>Features</li>
            <li className="nav-link" onClick={() => scrollToSection('journey')}>Journey</li>
            <li className="nav-link" onClick={() => scrollToSection('benefits')}>Benefits</li>
          </ul>
          <div className="nav-buttons">
            <button className="login-btn" onClick={() => window.location.href = '/login'}>Login</button>
            <button className="signup-btn" onClick={() => window.location.href = '/signup'}>Sign Up</button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <h1 className="hero-title">
            YOUR GATEWAY<br />
             TO SEAMLESS AIR TRAVEL
          </h1>
          <p className="hero-subtitle">
            Revolutionising journeys from search to boarding.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Book Your Journey</button>
            <button className="btn-secondary">Learn More</button>
          </div>
        </div>
      </section>

      {/* What Is Section */}
      <section className="section what-is-section">
        <div className="container">
          <h2 className="section-title">What Is a Flight Ticket Booking System?</h2>
          <p className="section-subtitle">
            A sophisticated software platform enabling travellers to search, select, and purchase airline tickets online. 
            It integrates real-time airline data for seamless booking.
          </p>
          
          <div className="what-is-grid">
            <div className="what-is-card">
              <div className="card-icon"><i className="fas fa-search"></i></div>
              <h3 className="card-title">Search & Select</h3>
              <p className="card-description">Find flights easily.</p>
            </div>
            <div className="what-is-card">
              <div className="card-icon"><i className="fas fa-shopping-cart"></i></div>
              <h3 className="card-title">Purchase Online</h3>
              <p className="card-description">Secure ticket acquisition.</p>
            </div>
            <div className="what-is-card">
              <div className="card-icon"><i className="fas fa-globe"></i></div>
              <h3 className="card-title">Global Connectivity</h3>
              <p className="card-description">Links airlines and customers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Components */}
      <section className="section components-section">
        <div className="container">
          <h2 className="section-title">The Core Components Behind Every Booking</h2>
          <p className="section-subtitle">
            These systems form the Passenger Service System (PSS), the backbone of airline customer interaction.
          </p>
          
          <div className="components-grid">
            <div className="component-card">
              <h3 className="component-title">Central Reservation System (CRS)</h3>
              <p className="component-description">Manages reservations, schedules, and fares.</p>
            </div>
            <div className="component-card">
              <h3 className="component-title">Inventory Control System (ICS)</h3>
              <p className="component-description">Tracks seat availability dynamically.</p>
            </div>
            <div className="component-card">
              <h3 className="component-title">Departure Control System (DCS)</h3>
              <p className="component-description">Handles check-in and boarding.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How Systems Connect */}
      <section className="section connect-section">
        <div className="container">
          <h2 className="section-title">How Flight Booking Systems Connect the World</h2>
          <p className="section-subtitle">
            Intermediaries and real-time messaging ensure seamless global communication.
          </p>
          
          <div className="connect-flow">
            <div className="connect-step">
              <div className="connect-icon"><i className="fas fa-network-wired"></i></div>
              <h3 className="connect-title">Global Distribution Systems (GDS)</h3>
              <p className="connect-description">Links airlines, travel agents, and platforms.</p>
            </div>
            <div className="connect-step">
              <div className="connect-icon"><i className="fas fa-plane"></i></div>
              <h3 className="connect-title">Flight Aggregators</h3>
              <p className="connect-description">Compile comprehensive flight options.</p>
            </div>
            <div className="connect-step">
              <div className="connect-icon"><i className="fas fa-satellite-dish"></i></div>
              <h3 className="connect-title">Real-time Protocols</h3>
              <p className="connect-description">Ensures global system communication.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Journey */}
      <section className="section journey-section" id="journey">
        <div className="container">
          <h2 className="section-title">The Booking Journey: From Search to Ticket</h2>
          
          <div className="journey-steps">
            <div className="journey-step">
              <div className="step-number">01</div>
              <h3 className="step-title">Flight Search</h3>
              <p className="step-description">Find your ideal flight.</p>
            </div>
            <div className="journey-step">
              <div className="step-number">02</div>
              <h3 className="step-title">Booking</h3>
              <p className="step-description">Reserve your selected flight.</p>
            </div>
            <div className="journey-step">
              <div className="step-number">03</div>
              <h3 className="step-title">Ticketing</h3>
              <p className="step-description">Receive your electronic ticket.</p>
            </div>
            <div className="journey-step">
              <div className="step-number">04</div>
              <h3 className="step-title">Check-in and Boarding</h3>
              <p className="step-description">Smooth flight readiness.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Essential Features */}
      <section className="section features-section">
        <div className="container">
          <h2 className="section-title">Essential Features of Modern Flight Booking Systems</h2>
          <p className="section-subtitle">
            Today's systems offer convenience and flexibility for travellers worldwide.
          </p>
          
          <div className="features-list">
            <div className="feature-item">
              <div className="feature-bullet"></div>
              <span>User-friendly interfaces.</span>
            </div>
            <div className="feature-item">
              <div className="feature-bullet"></div>
              <span>Secure payment gateways.</span>
            </div>
            <div className="feature-item">
              <div className="feature-bullet"></div>
              <span>Multi-language and currency support.</span>
            </div>
            <div className="feature-item">
              <div className="feature-bullet"></div>
              <span>Ancillary services booking.</span>
            </div>
            <div className="feature-item">
              <div className="feature-bullet"></div>
              <span>Fast, error-free reservations.</span>
            </div>
            <div className="feature-item">
              <div className="feature-bullet"></div>
              <span>Mobile-optimised platforms.</span>
            </div>
          </div>
          
          <p className="features-bottom-text">
            Book your next journey anytime, anywhere, with confidence and ease.
          </p>
        </div>
      </section>

      {/* Why Systems Matter */}
      <section className="section benefits-section" id="benefits">
        <div className="container">
          <h2 className="section-title">Why Flight Booking Systems Matter</h2>
          <p className="section-subtitle">Benefits for Travellers and Businesses.</p>
          
          <div className="benefits-grid">
            <div className="benefit-card">
              <h3 className="benefit-title">For Travellers</h3>
              <p className="benefit-description">
                Convenience, transparency, wider choice, secure transactions.
              </p>
            </div>
            <div className="benefit-card">
              <h3 className="benefit-title">For Airlines & Agencies</h3>
              <p className="benefit-description">
                Streamlined operations, data insights, increased sales.
              </p>
            </div>
          </div>
          
          <div className="quote-section">
            "American Airlines' 2024 tech outage showed how critical robust booking systems are to avoid 
            disruptions affecting thousands of passengers."
          </div>
        </div>
      </section>

      {/* Future Trends */}
      <section className="section trends-section">
        <div className="container">
          <h2 className="section-title">Challenges and Future Trends in Flight Booking Technology</h2>
          <p className="section-subtitle">
            The industry evolves towards smarter, more personalised travel.
          </p>
          
          <div className="trends-grid">
            <div className="trend-card">
              <div className="trend-number">1</div>
              <h3 className="trend-title">Dynamic Pricing</h3>
              <p className="trend-description">Managing complex fare classes.</p>
            </div>
            <div className="trend-card">
              <div className="trend-number">2</div>
              <h3 className="trend-title">NDC Standards</h3>
              <p className="trend-description">Richer, personalised offers.</p>
            </div>
            <div className="trend-card">
              <div className="trend-number">3</div>
              <h3 className="trend-title">AI Integration</h3>
              <p className="trend-description">Predictive analytics, disruption management.</p>
            </div>
            <div className="trend-card">
              <div className="trend-number">4</div>
              <h3 className="trend-title">Mobile-First</h3>
              <p className="trend-description">Voice-activated booking experiences.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Take Off?</h2>
            <h3 className="cta-subtitle">Embrace the Future of Flight Booking</h3>
            <p className="cta-description">Understanding these systems is key for seamless journeys.</p>
            <p className="cta-description">Explore trusted platforms and innovative solutions.</p>
            <button className="btn-primary" style={{marginTop: '2rem'}}>
              Discover Solutions
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>
            &copy; 2025 Flight Booking System. All rights reserved. | 
            Revolutionising air travel through innovative technology solutions.
          </p>
        </div>
       
      </footer>
    </div>
  );
};

export default FlightBookingLanding;