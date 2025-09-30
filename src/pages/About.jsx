import React from 'react';

// Import images from your assets folder
import directorImage from '../assets/Images/Director.jpeg';
import image1 from '../assets/Images/Img1.jpeg';
import image2 from '../assets/Images/Img2.jpeg';

const About = () => {
  return (
    <div className="container">
      <div style={aboutContainer}>
        <h1 style={pageTitle}>About Tribling Solution</h1>
        
        <div style={aboutContent}>
          <div style={aboutText}>
            <h2 style={sectionTitle}>Our Story</h2>
            <p style={paragraph}>
              Founded in 2020, Tribling Solution emerged from a simple vision: to help businesses 
              triple their potential through innovative technology solutions. What started as a 
              small team of passionate developers has grown into a comprehensive technology 
              consultancy serving clients across various industries.
            </p>
            
            <p style={paragraph}>
              Our name "Tribling" reflects our core mission - to triple your business outcomes 
              through strategic technology implementation, expert development, and ongoing support.
            </p>

            <h2 style={sectionTitle}>Our Mission</h2>
            <p style={paragraph}>
              To empower businesses with cutting-edge technology solutions that drive growth, 
              efficiency, and innovation. We believe that every business deserves access to 
              world-class technology expertise, regardless of size or industry.
            </p>

            <h2 style={sectionTitle}>Our Values</h2>
            <div className="grid grid-2" style={valuesGrid}>
              <div className="card">
                <h3 style={valueTitle}>Innovation</h3>
                <p>We stay ahead of technology trends and continuously explore new solutions.</p>
              </div>
              <div className="card">
                <h3 style={valueTitle}>Excellence</h3>
                <p>We deliver high-quality work and maintain the highest standards in everything we do.</p>
              </div>
              <div className="card">
                <h3 style={valueTitle}>Collaboration</h3>
                <p>We work closely with our clients as partners, ensuring their vision becomes reality.</p>
              </div>
              <div className="card">
                <h3 style={valueTitle}>Integrity</h3>
                <p>We believe in transparency, honesty, and doing what's right for our clients.</p>
              </div>
            </div>

            {/* Additional Images below Values */}
            <div style={imagesRow}>
              <img src={image1} alt="Team Collaboration" style={imageStyle} />
              <img src={image2} alt="Innovation Lab" style={imageStyle} />
            </div>

            <h2 style={sectionTitle}>Our Team</h2>
            <p style={paragraph}>
              Our team consists of experienced developers, designers, project managers, and 
              technology consultants who are passionate about delivering exceptional results. 
              Each team member brings unique expertise and perspectives, allowing us to 
              tackle complex challenges and deliver comprehensive solutions.
            </p>

            {/* Director Section */}
            <div style={directorSection}>
              <img src={directorImage} alt="Director" style={directorImageStyle} />
              <div style={directorText}>
                <h3 style={directorName}>Rakesh Partey</h3>
                <p style={directorTitle}>Founder & CEO</p>
                <p style={directorBio}>
                  Rakesh leads Tribling Solution with over 15 years of experience in technology and business strategy. 
                  Her vision and leadership drive the company’s mission to empower clients worldwide.
                </p>
              </div>
            </div>
          </div>

          <div style={statsSection}>
            <h2 style={sectionTitle}>By The Numbers</h2>
            <div className="grid grid-3" style={statsGrid}>
              <div style={statCard}>
                <div style={statNumber}>50+</div>
                <div style={statLabel}>Projects Completed</div>
              </div>
              <div style={statCard}>
                <div style={statNumber}>25+</div>
                <div style={statLabel}>Happy Clients</div>
              </div>
              <div style={statCard}>
                <div style={statNumber}>15+</div>
                <div style={statLabel}>Team Members</div>
              </div>
              <div style={statCard}>
                <div style={statNumber}>3</div>
                <div style={statLabel}>Years Experience</div>
              </div>
              <div style={statCard}>
                <div style={statNumber}>99%</div>
                <div style={statLabel}>Client Satisfaction</div>
              </div>
              <div style={statCard}>
                <div style={statNumber}>24/7</div>
                <div style={statLabel}>Support Available</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const aboutContainer = {
  padding: '60px 0'
};

const pageTitle = {
  textAlign: 'center',
  fontSize: '3rem',
  marginBottom: '50px',
  color: '#2c3e50'
};

const aboutContent = {
  display: 'grid',
  gap: '60px'
};

const aboutText = {
  lineHeight: '1.8'
};

const sectionTitle = {
  fontSize: '2rem',
  marginBottom: '20px',
  color: '#2c3e50',
  marginTop: '40px'
};

const paragraph = {
  fontSize: '1.1rem',
  marginBottom: '20px',
  lineHeight: '1.8'
};

const valuesGrid = {
  marginTop: '20px'
};

const valueTitle = {
  fontSize: '1.3rem',
  marginBottom: '15px',
  color: '#2c3e50'
};

const imagesRow = {
  display: 'flex',
  gap: '20px',
  marginTop: '30px',
  flexWrap: 'wrap',
  justifyContent: 'center'
};

const imageStyle = {
  width: 'calc(50% - 10px)',
  borderRadius: '12px',
  boxShadow: '0 6px 15px rgba(0,0,0,0.1)',
  objectFit: 'cover',
  maxHeight: '250px'
};

const directorSection = {
  display: 'flex',
  gap: '30px',
  marginTop: '40px',
  alignItems: 'center',
  flexWrap: 'wrap'
};

const directorImageStyle = {
  width: '250px',
  height: '300px',
  borderRadius: '20px',
  objectFit: 'cover',
  boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
};

const directorText = {
  maxWidth: '600px'
};

const directorName = {
  fontSize: '1.8rem',
  fontWeight: '700',
  color: '#2c3e50',
  marginBottom: '6px'
};

const directorTitle = {
  fontSize: '1.2rem',
  fontWeight: '600',
  color: '#667eea',
  marginBottom: '15px'
};

const directorBio = {
  fontSize: '1rem',
  lineHeight: '1.6',
  color: '#444'
};

const statsSection = {
  background: '#f8f9fa',
  padding: '40px',
  borderRadius: '12px'
};

const statsGrid = {
  marginTop: '30px'
};

const statCard = {
  textAlign: 'center',
  padding: '30px',
  background: 'white',
  borderRadius: '12px',
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
};

const statNumber = {
  fontSize: '2.5rem',
  fontWeight: 'bold',
  color: '#667eea',
  marginBottom: '10px'
};

const statLabel = {
  fontSize: '1.1rem',
  color: '#666'
};

export default About;
