import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section style={heroSection}>
        <div className="container">
          <div style={heroContent}>
            <h1 style={heroTitle}>Welcome to Tribling Solution</h1>
            <p style={heroSubtitle}>
              We help businesses triple their potential through innovative technology solutions. 
              From web development to AI consulting, we've got you covered.
            </p>
            <div style={heroButtons}>
              <Link to="/services" className="btn" style={heroButton}>
                Our Services
              </Link>
              <Link to="/contact" className="btn btn-secondary" style={heroButton}>
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={featuresSection}>
        <div className="container">
          <h2 style={sectionTitle}>Why Choose Tribling Solution?</h2>
          <div className="grid grid-3">
            <div className="card">
              <h3 style={featureTitle}>Expert Team</h3>
              <p>Our team of experienced developers and consultants bring years of expertise to every project.</p>
            </div>
            <div className="card">
              <h3 style={featureTitle}>Cutting-Edge Technology</h3>
              <p>We use the latest technologies and frameworks to deliver modern, scalable solutions.</p>
            </div>
            <div className="card">
              <h3 style={featureTitle}>Proven Results</h3>
              <p>We've helped numerous businesses achieve their goals and triple their growth potential.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section style={servicesSection}>
        <div className="container">
          <h2 style={sectionTitle}>Our Services</h2>
          <div className="grid grid-2">
            <div className="card">
              <h3 style={serviceTitle}>Web Development</h3>
              <p>Custom websites and web applications built with modern frameworks like React, Node.js, and more.</p>
            </div>
            <div className="card">
              <h3 style={serviceTitle}>Mobile Apps</h3>
              <p>Native and cross-platform mobile applications for iOS and Android platforms.</p>
            </div>
            <div className="card">
              <h3 style={serviceTitle}>Cloud Consulting</h3>
              <p>Cloud infrastructure setup, migration, and optimization for your business needs.</p>
            </div>
            <div className="card">
              <h3 style={serviceTitle}>AI & ML Solutions</h3>
              <p>Artificial Intelligence and Machine Learning solutions to transform your business processes.</p>
            </div>
          </div>
          <div style={textCenter}>
            <Link to="/services" className="btn" style={viewAllButton}>
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={ctaSection}>
        <div className="container">
          <div style={ctaContent}>
            <h2 style={ctaTitle}>Ready to Triple Your Business?</h2>
            <p style={ctaText}>
              Let's discuss your project and how we can help you achieve your goals. 
              Contact us today for a free consultation.
            </p>
            <Link to="/contact" className="btn" style={ctaButton}>
              Start Your Project
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

const heroSection = {
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  padding: '100px 0',
  textAlign: 'center'
};

const heroContent = {
  maxWidth: '800px',
  margin: '0 auto'
};

const heroTitle = {
  fontSize: '3.5rem',
  fontWeight: 'bold',
  marginBottom: '20px'
};

const heroSubtitle = {
  fontSize: '1.3rem',
  marginBottom: '40px',
  lineHeight: '1.6'
};

const heroButtons = {
  display: 'flex',
  gap: '20px',
  justifyContent: 'center',
  flexWrap: 'wrap'
};

const heroButton = {
  minWidth: '150px'
};

const featuresSection = {
  padding: '80px 0',
  background: '#f8f9fa'
};

const sectionTitle = {
  textAlign: 'center',
  fontSize: '2.5rem',
  marginBottom: '50px',
  color: '#2c3e50'
};

const featureTitle = {
  fontSize: '1.5rem',
  marginBottom: '15px',
  color: '#2c3e50'
};

const servicesSection = {
  padding: '80px 0'
};

const serviceTitle = {
  fontSize: '1.3rem',
  marginBottom: '15px',
  color: '#2c3e50'
};

const textCenter = {
  textAlign: 'center',
  marginTop: '40px'
};

const viewAllButton = {
  minWidth: '200px'
};

const ctaSection = {
  background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
  color: 'white',
  padding: '80px 0',
  textAlign: 'center'
};

const ctaContent = {
  maxWidth: '600px',
  margin: '0 auto'
};

const ctaTitle = {
  fontSize: '2.5rem',
  marginBottom: '20px'
};

const ctaText = {
  fontSize: '1.2rem',
  marginBottom: '40px',
  lineHeight: '1.6'
};

const ctaButton = {
  fontSize: '1.2rem',
  padding: '15px 30px'
};

export default Home;