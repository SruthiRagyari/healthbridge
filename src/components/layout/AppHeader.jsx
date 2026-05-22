// AppHeader — Clean professional navigation
import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import './AppHeader.css';

const AppHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <header className={`app-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-inner">
        <Link to="/" className="header-logo" id="logo-link">
          <div className="logo-mark">
            <svg viewBox="0 0 24 24"><path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z"/></svg>
          </div>
          <span className="logo-name">HealthBridge</span>
        </Link>

        <nav className="header-nav">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} id="nav-home">Home</NavLink>
          <NavLink to="/symptom-checker" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} id="nav-checker">Symptom Checker</NavLink>
          <NavLink to="/hospital-finder" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} id="nav-finder">Find Care</NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} id="nav-about">About</NavLink>
        </nav>

        <div className="header-right">
          <span className="header-sdg">SDG 3 Project</span>
          <Link to="/symptom-checker" className="btn btn-primary btn-sm" id="header-cta-btn">Check Symptoms</Link>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
