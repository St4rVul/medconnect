import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Calendar, FileText, User, Menu, X, LogOut } from 'lucide-react';
import { uxContent } from '../../content/uxWriting';
import './Navbar.css';

const Navbar = ({ user }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { nav } = uxContent;

  const navItems = [
    { path: '/home', label: nav.home, icon: Home, ariaLabel: nav.aria.home },
    { path: '/appointments', label: nav. appointments, icon: Calendar, ariaLabel: nav.aria.appointments },
    { path: '/history', label: nav. history, icon: FileText, ariaLabel: nav.aria. history },
    { path: '/profile', label: nav. profile, icon: User }
  ];

  return (
    <header className="navbar">
      <div className="container navbar__container">
        <Link to="/home" className="navbar__logo">
          <span className="navbar__logo-icon">🏥</span>
          <span className="navbar__logo-text">MedConnect</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="navbar__nav" aria-label="Navegación principal">
          <ul className="navbar__list">
            {navItems.map((item) => (
              <li key={item. path}>
                <Link
                  to={item.path}
                  className={`navbar__link ${location. pathname === item.path ? 'active' : ''}`}
                  aria-label={item.ariaLabel}
                  aria-current={location.pathname === item. path ? 'page' : undefined}
                >
                  <item.icon size={20} aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile menu button */}
        <button
          className="navbar__toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? nav.aria. close : nav.aria.menu}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        <div className={`navbar__mobile ${isOpen ? 'open' : ''}`}>
          <nav aria-label="Navegación móvil">
            <ul className="navbar__mobile-list">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`navbar__mobile-link ${location.pathname === item.path ? 'active' : ''}`}
                    onClick={() => setIsOpen(false)}
                  >
                    <item.icon size={24} aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <button className="navbar__mobile-link navbar__logout">
                  <LogOut size={24} aria-hidden="true" />
                  <span>{nav.logout}</span>
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;