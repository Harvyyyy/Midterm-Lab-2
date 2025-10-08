import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="footer-bottom">
        <p>&copy; {currentYear} PnC University. All Rights Reserved.</p>
    </div>
  );
};

export default Footer;