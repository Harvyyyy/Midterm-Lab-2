import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import '../styles/Header.css';

const Header = () => {
  return (
    <header className="header">
      <nav className="header-nav">
        <Link to="/" className="logo">PnC</Link>
        <ul className="nav-links">
          <li><NavLink to="/" className="nav-link" end>Home</NavLink></li>
          <li><NavLink to="/mission-vision" className="nav-link">Mission & Vision</NavLink></li>
          <li><NavLink to="/gallery" className="nav-link">Gallery</NavLink></li>
          <li><NavLink to="/about" className="nav-link">About</NavLink></li>
          <li><NavLink to="/contact" className="nav-link">Contact</NavLink></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;