import React from 'react'
import './footer.css'
import { FaInstagram } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

const Footer = () => {
  return (
    <footer>
      <a href="#home" className="footer__logo">AG</a>

      <ul className="permalinks">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#portfolio">Portfolio</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <div className="footer__socials">
        <a
          href="https://instagram.com/_arijitgantait_"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          title="Instagram"
        >
          <FaInstagram />
        </a>
        <a
          href="https://x.com/GantaitArijit"
          target="_blank"
          rel="noreferrer"
          aria-label="X"
          title="X"
        >
          <FaXTwitter />
        </a>
      </div>

      <div className="footer__copyright">
        <small>&copy; arijit gantait. All rights reserved</small>
      </div>
    </footer>
  )
}

export default Footer