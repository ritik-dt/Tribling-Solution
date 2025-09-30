import React, { useState } from 'react';

// Professional ContactForm component with styled inputs
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can add form submission logic here
    alert('Message sent!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle} noValidate>
      <label htmlFor="name" style={labelStyle}>Name</label>
      <input
        type="text"
        id="name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        style={inputStyle}
        placeholder="Your full name"
        required
      />

      <label htmlFor="email" style={labelStyle}>Email</label>
      <input
        type="email"
        id="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        style={inputStyle}
        placeholder="you@example.com"
        required
      />

      <label htmlFor="message" style={labelStyle}>Message</label>
      <textarea
        id="message"
        name="message"
        value={formData.message}
        onChange={handleChange}
        style={{...inputStyle, height: '120px', resize: 'vertical'}}
        placeholder="Write your message here..."
        required
      />

      <button type="submit" style={buttonStyle}>Send Message</button>
    </form>
  );
};

// Main Contact page component
const Contact = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div style={pageWrapper}>
      <div className="container">
        <div style={contactContainer}>
          {/* Hero Section */}
          <div style={heroSection}>
            <h1 style={pageTitle}>Get In Touch</h1>
            <p style={pageSubtitle}>
              Ready to triple your business potential? Let's start a conversation 
              and discuss how we can help transform your ideas into reality.
            </p>
          </div>

          <div className="grid grid-2" style={contactGrid}>
            {/* Contact Information Card */}
            <div style={contactInfo}>
              <div style={infoHeader}>
                <div style={iconWrapper}>
                  <span style={icon}>📍</span>
                </div>
                <h2 style={infoTitle}>Contact Information</h2>
              </div>
              
              <div style={infoList}>
                <div style={infoItem}>
                  <div style={infoIcon}>✉️</div>
                  <div>
                    <h3 style={itemTitle}>Email</h3>
                    <a href="mailto:info@triblingsolution.com" style={itemLink}>
                      info@triblingsolution.com
                    </a>
                  </div>
                </div>

                <div style={infoItem}>
                  <div style={infoIcon}>📞</div>
                  <div>
                    <h3 style={itemTitle}>Phone</h3>
                    <a href="tel:+15551234567" style={itemLink}>
                      1800-419-9661, +91 9179390777
                    </a>
                  </div>
                </div>

                <div style={infoItem}>
                  <div style={infoIcon}>📍</div>
                  <div>
                    <h3 style={itemTitle}>Address</h3>
                    <p style={itemContent}>
                      138, Shankracharya Flower City<br />
                      Katara Hills, Bhopal,<br />
                      Madhya Pradesh, 462026
                    </p>
                  </div>
                </div>

                <div style={infoItem}>
                  <div style={infoIcon}>🕐</div>
                  <div>
                    <h3 style={itemTitle}>Business Hours</h3>
                    <p style={itemContent}>
                      Mon - Fri: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 4:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              <div style={socialSection}>
                <h3 style={socialTitle}>Connect With Us</h3>
                <div style={socialLinks}>
                  <a href="#" style={socialLink}>
                    <span style={socialIcon}>in</span>
                    <span>LinkedIn</span>
                  </a>
                  <a href="#" style={socialLink}>
                    <span style={socialIcon}>𝕏</span>
                    <span>Twitter</span>
                  </a>
                  <a href="#" style={socialLink}>
                    <span style={socialIcon}>⚡</span>
                    <span>GitHub</span>
                  </a>
                  <a href="#" style={socialLink}>
                    <span style={socialIcon}>f</span>
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form Card */}
            <div style={contactFormSection}>
              <div
                style={{
                  ...formCard,
                  ...(isHovered ? formCardHover : {})
                }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <h2 style={formTitle}>Send Us a Message</h2>
                <p style={formSubtitle}>
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div style={mapSection}>
            <h2 style={mapTitle}>Visit Our Office</h2>
            <div style={mapPlaceholder}>
              <div style={mapContent}>
                <div style={mapIconWrapper}>
                  <span style={mapIcon}>🗺️</span>
                </div>
                <h3 style={mapText}>Interactive Map</h3>
                <p style={mapDescription}>
                  Our office is located in the heart of Innovation City. 
                  A Google Maps integration would display here for easy navigation.
                </p>
                <button style={mapButton}><a href='https://www.google.com/maps/search/A+-138,Shankracharya+Flower+Citykatara+Hills+Bhopal+Bhopal-462026+Madhya+Pradesh,Bhopal,Madhya+Pradesh,462043/@23.1874211,77.4579169,3049m/data=!3m2!1e3!4b1?entry=ttu&g_ep=EgoyMDI1MDkyNC4wIKXMDSoASAFQAw%3D%3D'>Get Directions</a></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Styles
const pageWrapper = {
  background: 'linear-gradient(to bottom, #f8f9fa 0%, #ffffff 100%)',
  minHeight: '100vh'
};

const contactContainer = {
  padding: '80px 0'
};

const heroSection = {
  textAlign: 'center',
  marginBottom: '60px'
};

const pageTitle = {
  fontSize: '3.5rem',
  fontWeight: '800',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
  marginBottom: '20px',
  letterSpacing: '-1px'
};

const pageSubtitle = {
  fontSize: '1.3rem',
  color: '#666',
  maxWidth: '700px',
  margin: '0 auto',
  lineHeight: '1.8'
};

const contactGrid = {
  gap: '40px',
  marginBottom: '60px',
  alignItems: 'start'
};

const contactInfo = {
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  padding: '0',
  borderRadius: '20px',
  boxShadow: '0 10px 40px rgba(102, 126, 234, 0.3)',
  overflow: 'hidden',
  color: 'white'
};

const infoHeader = {
  padding: '40px',
  textAlign: 'center',
  background: 'rgba(255, 255, 255, 0.1)',
  backdropFilter: 'blur(10px)'
};

const iconWrapper = {
  width: '80px',
  height: '80px',
  background: 'rgba(255, 255, 255, 0.2)',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto 20px auto',
  border: '3px solid rgba(255, 255, 255, 0.3)'
};

const icon = {
  fontSize: '2.5rem'
};

const infoTitle = {
  fontSize: '2rem',
  fontWeight: '700',
  margin: '0',
  color: 'white'
};

const infoList = {
  padding: '40px'
};

const infoItem = {
  display: 'flex',
  gap: '20px',
  marginBottom: '30px',
  padding: '20px',
  background: 'rgba(255, 255, 255, 0.1)',
  borderRadius: '12px',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  cursor: 'pointer'
};

const infoIcon = {
  fontSize: '2rem',
  flexShrink: 0
};

const itemTitle = {
  fontSize: '1.1rem',
  fontWeight: '600',
  marginBottom: '8px',
  color: 'rgba(255, 255, 255, 0.9)'
};

const itemContent = {
  fontSize: '1rem',
  lineHeight: '1.6',
  color: 'rgba(255, 255, 255, 0.85)',
  margin: '0'
};

const itemLink = {
  fontSize: '1rem',
  color: 'white',
  textDecoration: 'none',
  borderBottom: '1px solid rgba(255, 255, 255, 0.5)',
  transition: 'border-color 0.3s ease',
  display: 'inline-block'
};

const socialSection = {
  padding: '30px 40px 40px 40px',
  background: 'rgba(0, 0, 0, 0.1)',
  borderTop: '1px solid rgba(255, 255, 255, 0.2)'
};

const socialTitle = {
  fontSize: '1.3rem',
  fontWeight: '600',
  marginBottom: '20px',
  color: 'white'
};

const socialLinks = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: '15px'
};

const socialLink = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  color: 'white',
  textDecoration: 'none',
  fontSize: '1rem',
  padding: '12px 16px',
  background: 'rgba(255, 255, 255, 0.15)',
  borderRadius: '10px',
  transition: 'all 0.3s ease',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  fontWeight: '500'
};

const socialIcon = {
  fontSize: '1.3rem',
  fontWeight: 'bold'
};

const contactFormSection = {
  display: 'flex',
  justifyContent: 'center'
};

// Updated form card styles with hover effect
const formCard = {
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  padding: '50px 45px',
  borderRadius: '25px',
  boxShadow: '0 15px 50px rgba(102, 126, 234, 0.5)',
  width: '100%',
  border: 'none',
  color: 'white',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  cursor: 'default',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center'
};

const formCardHover = {
  transform: 'translateY(-10px)',
  boxShadow: '0 25px 60px rgba(102, 126, 234, 0.7)'
};

const formTitle = {
  fontSize: '2.5rem',
  fontWeight: '800',
  marginBottom: '15px',
  color: 'white',
  textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)'
};

const formSubtitle = {
  fontSize: '1.2rem',
  color: 'rgba(255, 255, 255, 0.85)',
  marginBottom: '40px',
  lineHeight: '1.6',
  textAlign: 'center',
  maxWidth: '400px'
};

// ContactForm input styles
const formStyle = {
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: '20px'
};

const labelStyle = {
  fontWeight: '600',
  fontSize: '1rem',
  color: 'white',
  marginBottom: '6px'
};

const inputStyle = {
  padding: '12px 16px',
  fontSize: '1rem',
  borderRadius: '12px',
  border: '1.5px solid rgba(255, 255, 255, 0.6)',
  backgroundColor: 'rgba(255, 255, 255, 0.15)',
  color: 'white',
  outline: 'none',
  transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
  fontFamily: 'inherit',
  boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.1)'
};

const buttonStyle = {
  marginTop: '10px',
  padding: '15px 0',
  fontSize: '1.1rem',
  fontWeight: '700',
  color: '#fff',
  background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
  border: 'none',
  borderRadius: '30px',
  cursor: 'pointer',
  boxShadow: '0 8px 20px rgba(102, 126, 234, 0.5)',
  transition: 'background 0.3s ease'
};

const mapSection = {
  textAlign: 'center',
  marginTop: '80px'
};

const mapTitle = {
  fontSize: '2.5rem',
  fontWeight: '700',
  marginBottom: '40px',
  color: '#2c3e50'
};

const mapPlaceholder = {
  background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
  border: '3px dashed #dee2e6',
  borderRadius: '20px',
  padding: '80px 40px',
  maxWidth: '900px',
  margin: '0 auto',
  position: 'relative',
  overflow: 'hidden'
};

const mapContent = {
  position: 'relative',
  zIndex: 1
};

const mapIconWrapper = {
  width: '100px',
  height: '100px',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto 20px auto',
  boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)'
};

const mapIcon = {
  fontSize: '3rem'
};

const mapText = {
  fontSize: '2rem',
  fontWeight: '700',
  marginBottom: '15px',
  color: '#2c3e50'
};

const mapDescription = {
  fontSize: '1.1rem',
  lineHeight: '1.8',
  color: '#666',
  maxWidth: '600px',
  margin: '0 auto 30px auto'
};

const mapButton = {
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  border: 'none',
  padding: '15px 40px',
  fontSize: '1.1rem',
  fontWeight: '600',
  borderRadius: '30px',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  boxShadow: '0 5px 20px rgba(102, 126, 234, 0.4)'
};

export default Contact;