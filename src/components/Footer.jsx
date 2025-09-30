import React from 'react';

const Footer = () => {
  return (
    <footer style={footerStyle}>
      <div className="container">
        <div style={footerContent}>
          <div style={footerSection}>
            <h3 style={footerTitle}>Tribling Solution</h3>
            <p style={footerText}>
              Your trusted partner in innovative technology solutions. 
              We help businesses triple their potential through cutting-edge technology.
            </p>
          </div>
          
          <div style={footerSection}>
            <h4 style={footerSubtitle}>Quick Links</h4>
            <ul style={footerList}>
              <li><a href="/" style={footerLink}>Home</a></li>
              <li><a href="/about" style={footerLink}>About</a></li>
              <li><a href="/services" style={footerLink}>Services</a></li>
              <li><a href="/contact" style={footerLink}>Contact</a></li>
            </ul>
          </div>
          
          <div style={footerSection}>
            <h4 style={footerSubtitle}>Contact Info</h4>
            <p style={footerText}>
              Email: info@triblingsolution.com<br />
              Phone: +91 9179390777, 1800-419-9661<br />
              Address: 138,Shankracharya Flower City, Katara Hills, Bhopal, Madhya Pradesh, 462026
            </p>
          </div>
        </div>
        
        <div style={copyrightStyle}>
  <p>
    &copy; 2023 Tribling Solution. All rights reserved. || Developed By{' '}
    <a 
      href="https://ritik-tembhurne.vercel.app/" 
      target="_blank" 
      rel="noopener noreferrer"
      style={{ color: 'inherit', textDecoration: 'none', cursor: 'default' }}
    >
      Ritik Tembhurne
    </a>
  </p>
</div>
      </div>
    </footer>
  );
};

const footerStyle = {
  background: '#2c3e50',
  color: 'white',
  padding: '40px 0 20px',
  marginTop: '60px'
};

const footerContent = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: '40px',
  marginBottom: '30px'
};

const footerSection = {
  display: 'flex',
  flexDirection: 'column'
};

const footerTitle = {
  fontSize: '1.5rem',
  marginBottom: '15px',
  color: '#ecf0f1'
};

const footerSubtitle = {
  fontSize: '1.2rem',
  marginBottom: '15px',
  color: '#ecf0f1'
};

const footerText = {
  lineHeight: '1.6',
  color: '#bdc3c7'
};

const footerList = {
  listStyle: 'none',
  padding: 0
};

const footerLink = {
  color: '#bdc3c7',
  textDecoration: 'none',
  transition: 'color 0.3s ease'
};

const copyrightStyle = {
  borderTop: '1px solid #34495e',
  paddingTop: '20px',
  textAlign: 'center',
  color: '#95a5a6'
};

export default Footer;