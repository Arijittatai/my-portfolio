import React from 'react'
import './about.css'
import { FaAward } from 'react-icons/fa'
import { FiUsers } from 'react-icons/fi'
import { VscFolderLibrary } from 'react-icons/vsc'

const About = () => {
  return (
    <section id="about">
      <h5>Get To Know</h5>
      <h2>About Me</h2>

      <div className="container about__container">
        <div className="about__content">
          <div className="about__cards">
            <article className="about__card">
              <FaAward className="about__icon" />
              <h5>Education</h5>
              <small>B.Tech in CS (2026)</small>
            </article>

            <article className="about__card">
              <FiUsers className="about__icon" />
              <h5>Role</h5>
              <small>MERN Stack Developer</small>
            </article>

            <article className="about__card">
              <VscFolderLibrary className="about__icon" />
              <h5>Projects</h5>
              <small>Full-Stack & AI Apps</small>
            </article>
          </div>

          <p>
            I am a Computer Engineering graduate passionate about building clean,
            responsive full-stack web applications using MongoDB, Express.js,
            React, and Node.js.
          </p>

          <a href="#contact" className="btn btn-primary">Let's Talk</a>
        </div>
      </div>
    </section>
  )
}

export default About