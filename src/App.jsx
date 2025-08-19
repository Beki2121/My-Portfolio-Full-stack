import React, { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Resume from './components/Resume';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import Certificates from './components/Certificates';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <div className={darkMode ? 'dark-mode' : 'light-mode'} style={{ minHeight: '100vh', transition: 'background 0.3s' }}>
      <button
        onClick={toggleDarkMode}
        className="btn btn-light position-fixed"
        style={{ top: 24, right: 24, zIndex: 9999, borderRadius: '50%', boxShadow: '0 2px 8px rgba(0,0,0,0.12)', width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}
        aria-label="Toggle dark mode"
        title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        <i className={darkMode ? 'bi bi-sun-fill text-warning' : 'bi bi-moon-fill text-primary'}></i>
      </button>
      <Header />
      <div className="main-content">
        <main>
          <Hero />
          <About darkMode={darkMode} />
          <Resume />
          <Portfolio darkMode={darkMode} />
          <Services />
          <Testimonials />
          <Certificates />
          <Contact />
        </main>
        <Footer />
      </div>
      <Chatbot />
      <style>{`
        .dark-mode {
          background: #101624 !important;
          color: #f3f6fa !important;
        }
        .dark-mode .card, .dark-mode .section, .dark-mode .about.section, .dark-mode .skills.section {
          background: #18213a !important;
          color: #f3f6fa !important;
        }
        .dark-mode .card-title, .dark-mode h1, .dark-mode h2, .dark-mode h3, .dark-mode h4, .dark-mode h5, .dark-mode h6 {
          color: #61dafb !important;
        }
        .dark-mode .btn-light {
          background: #222 !important;
          color: #fff !important;
          border: none;
        }
        .dark-mode .btn-primary {
          background: #61dafb !important;
          color: #222 !important;
          border: none;
        }
        .dark-mode input, .dark-mode textarea, .dark-mode .form-control {
          background: #232b3e !important;
          color: #f3f6fa !important;
          border: 1px solid #2c3550 !important;
        }
        .dark-mode .input-group-text {
          background: #232b3e !important;
          color: #61dafb !important;
        }
        .dark-mode .portfolio-content {
          background: #232b3e !important;
        }
        .dark-mode .portfolio-info {
          background: #232b3e !important;
        }
        .dark-mode .portfolio-overlay {
          background: rgba(13,110,253,0.92) !important;
        }
        .dark-mode .alert-success {
          background: #1e2a3a !important;
          color: #61dafb !important;
        }
        .dark-mode .alert-info {
          background: #1e2a3a !important;
          color: #61dafb !important;
        }
      `}</style>
    </div>
  )
}

export default App
