import React from 'react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Desktop & Hardware Support',
      description: 'On-site and remote repair of computers, laptops, printers, and peripherals. We handle hardware diagnostics, upgrades, and replacements.',
      features: [
        'Hardware Diagnostics',
        'Component Upgrades',
        'Peripheral Setup',
        'Warranty Management'
      ],
      icon: '💻'
    },
    {
      id: 2,
      title: 'IT Helpdesk & Remote Support',
      description: '24/7 helpdesk services for software issues, OS troubleshooting, and application support via phone, chat, or remote access.',
      features: [
        'Remote Desktop Access',
        'Software Installation',
        'Virus & Malware Removal',
        'User Training'
      ],
      icon: '🖥️'
    },
    {
      id: 3,
      title: 'Network Engineering',
      description: 'Setup, maintenance, and optimization of office networks, including Wi-Fi, routers, and cabling for seamless connectivity.',
      features: [
        'Network Configuration',
        'Wi-Fi Optimization',
        'Troubleshooting Connectivity',
        'LAN/WAN Setup'
      ],
      icon: '🌐'
    },
    {
      id: 4,
      title: 'Cybersecurity Services',
      description: 'Protect your systems with antivirus setup, firewall management, data encryption, and security audits.',
      features: [
        'Antivirus Deployment',
        'Firewall Configuration',
        'Security Audits',
        'Incident Response'
      ],
      icon: '🔒'
    },
    {
      id: 5,
      title: 'Data Backup & Recovery',
      description: 'Automated backup solutions and data recovery services to safeguard against loss from hardware failure or cyber threats.',
      features: [
        'Cloud & Local Backups',
        'Data Recovery',
        'Disaster Recovery Planning',
        'Compliance Support'
      ],
      icon: '💾'
    },
    {
      id: 6,
      title: 'IT Consulting & Maintenance',
      description: 'Ongoing IT strategy, system audits, and preventive maintenance contracts for long-term efficiency.',
      features: [
        'System Audits',
        'Maintenance Contracts',
        'IT Strategy Planning',
        'Vendor Management'
      ],
      icon: '⚙️'
    }
  ];

  return (
    <div className="container">
      <div style={servicesContainer}>
        <h1 style={pageTitle}>Our Services</h1>
        <p style={pageSubtitle}>
          We offer comprehensive IT support and desktop engineering solutions to keep your business running smoothly. 
          Explore our services below to find the perfect fit for your needs.
        </p>

        <div className="grid grid-2" style={servicesGrid}>
          {services.map(service => (
            <div key={service.id} className="card" style={serviceCard}>
              <div style={serviceIcon}>{service.icon}</div>
              <h2 style={serviceTitle}>{service.title}</h2>
              <p style={serviceDescription}>{service.description}</p>
              
              <div style={featuresList}>
                <h4 style={featuresTitle}>Key Features:</h4>
                <ul style={featuresUl}>
                  {service.features.map((feature, index) => (
                    <li key={index} style={featureItem}>{feature}</li>
                  ))}
                </ul>
              </div>

              <div style={serviceAction}>
                <Link to="/contact" className="btn" style={serviceButton}>
                  Get Started
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div style={ctaSection}>
          <h2 style={ctaTitle}>Need IT Support? Let's Get Started</h2>
          <p style={ctaText}>
            Whether it's a quick desktop fix or comprehensive network engineering, our team is ready to assist. 
            Submit a ticket or schedule a consultation today.
          </p>
          <Link to="/contact" className="btn" style={ctaButton}>
            Open a Support Ticket
          </Link>
        </div>
      </div>
    </div>
  );
};

const servicesContainer = {
  padding: '60px 0'
};

const pageTitle = {
  textAlign: 'center',
  fontSize: '3rem',
  marginBottom: '20px',
  color: '#2c3e50'
};

const pageSubtitle = {
  textAlign: 'center',
  fontSize: '1.2rem',
  marginBottom: '60px',
  color: '#666',
  maxWidth: '800px',
  margin: '0 auto 60px auto'
};

const servicesGrid = {
  gap: '40px',
  marginBottom: '60px'
};

const serviceCard = {
  textAlign: 'center',
  position: 'relative',
  padding: '40px 30px'
};

const serviceIcon = {
  fontSize: '4rem',
  marginBottom: '20px'
};

const serviceTitle = {
  fontSize: '1.8rem',
  marginBottom: '15px',
  color: '#2c3e50'
};

const serviceDescription = {
  fontSize: '1.1rem',
  marginBottom: '25px',
  color: '#666',
  lineHeight: '1.6'
};

const featuresList = {
  marginBottom: '30px',
  textAlign: 'left'
};

const featuresTitle = {
  fontSize: '1.2rem',
  marginBottom: '15px',
  color: '#2c3e50'
};

const featuresUl = {
  listStyle: 'none',
  padding: 0
};

const featureItem = {
  padding: '8px 0',
  borderBottom: '1px solid #eee',
  color: '#666'
};

const serviceAction = {
  marginTop: 'auto'
};

const serviceButton = {
  width: '100%'
};

const ctaSection = {
  textAlign: 'center',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  padding: '60px 40px',
  borderRadius: '12px'
};

const ctaTitle = {
  fontSize: '2.5rem',
  marginBottom: '20px'
};

const ctaText = {
  fontSize: '1.2rem',
  marginBottom: '40px',
  maxWidth: '600px',
  margin: '0 auto 40px auto'
};

const ctaButton = {
  fontSize: '1.2rem',
  padding: '15px 40px',
  background: 'white',
  color: '#667eea'
};

export default Services;