import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const navItems = [
    { name: 'Main Page', path: '/' },
    { name: 'Control Surfaces', path: '/control-surfaces' },
    { name: 'Aircraft Info', path: '/aircraft-info' },
    { name: 'About', path: '/about' },
    { name: 'References', path: '/references' }
  ];

  const location = useLocation();

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <h1>Flying Metal</h1>
          </Link>
        </div>
        <nav className="nav">
          <ul className="nav-list">
            {navItems.map((item, index) => (
              <li key={index} className="nav-item">
                <Link 
                  to={item.path}
                  className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header; 