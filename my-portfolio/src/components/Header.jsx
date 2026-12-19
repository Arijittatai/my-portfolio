import React from 'react'
import './header.css'
import { BsLinkedin } from 'react-icons/bs'
import { FaGithub } from 'react-icons/fa'

const Header = () => {
  return (
    <header id="home">
      <div className="container header__container">
        <h5>Hello I am</h5>
        <h1>Arijit Gantait</h1>
        <h5 className="text-light">
          A passionate Full-Stack Software Developer 🚀 specializing in the MERN stack
          (MongoDB, Express.js, React, Node.js), with a strong foundation in Python,
          and SQL. I love building scalable web applications and turning real-world ideas
          into clean, efficient code.
        </h5>

        <div className="cta">
          <a href="#contact" className="btn btn-primary">Let&apos;s Talk</a>
          <a href="#portfolio" className="btn">View Projects</a>
        </div>

        <div className="header__highlights" aria-label="Key highlights">
          <span className="header__pill">MERN Stack</span>
          <span className="header__pill">Python &amp; SQL</span>
          <span className="header__pill">B.Tech CS &apos;26</span>
          <span className="header__pill">Open to SDE Roles</span>
        </div>

        <div className="header__socials">
          <a
            href="https://linkedin.com/in/arijit-gantait"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <BsLinkedin />
          </a>
          <a
            href="https://github.com/Arijittatai"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
        </div>

        <a href="#contact" className="scroll__down">Scroll Down</a>
      </div>
    </header>
  )
}

export default Header