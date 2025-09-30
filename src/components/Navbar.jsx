import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? activeStyle : {};
  };

  return (
    <nav style={navStyle}>
      <ul style={navListStyle}>
        <li>
          <Link to="/" style={{ ...linkStyle, ...isActive('/') }}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/about" style={{ ...linkStyle, ...isActive('/about') }}>
            About
          </Link>
        </li>
        <li>
          <Link to="/services" style={{ ...linkStyle, ...isActive('/services') }}>
            Services
          </Link>
        </li>
        <li>
          <Link to="/contact" style={{ ...linkStyle, ...isActive('/contact') }}>
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
};

const navStyle = {
  display: 'flex',
  alignItems: 'center'
};

const navListStyle = {
  display: 'flex',
  listStyle: 'none',
  gap: '30px',
  margin: 0,
  padding: 0
};

const linkStyle = {
  color: 'white',
  textDecoration: 'none',
  fontWeight: '600',
  fontSize: '1.1rem',
  padding: '10px 15px',
  borderRadius: '6px',
  transition: 'background-color 0.3s ease'
};

const activeStyle = {
  backgroundColor: 'rgba(255, 255, 255, 0.2)'
};

export default Navbar;