import React from 'react';
import './footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <a href="#home" className="footer-brand">AG</a>

      <ul className="footer-nav">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#portfolio">Portfolio</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <div className="footer-socials">
        <a href="https://instagram.com/_arijitgantait_" target="_blank" rel="noreferrer">IG</a>
        <a href="https://x.com/GantaitArijit" target="_blank" rel="noreferrer">X</a>
      </div>

      <p className="footer-copy">© arijit gantait. All rights reserved</p>
    </footer>
  );
};

export default Footer;