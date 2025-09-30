import React from 'react';
import Navbar from './Navbar';

const Header = () => {
  return (
    <header style={headerStyle}>
      <div className="container">
        <div style={headerContent}>
          <div style={logoStyle}>
            <h1 style={titleStyle}>Tribling Solution</h1>
            <p style={taglineStyle}>Triple Your Business Potential</p>
          </div>
          <Navbar />
        </div>
      </div>
    </header>
  );
};

const headerStyle = {
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  padding: '20px 0',
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
};

const headerContent = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '20px'
};

const logoStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start'
};

const titleStyle = {
  fontSize: '2.5rem',
  fontWeight: 'bold',
  marginBottom: '5px'
};

const taglineStyle = {
  fontSize: '1.1rem',
  opacity: 0.9,
  fontStyle: 'italic'
};

export default Header;