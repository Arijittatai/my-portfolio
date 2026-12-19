import React from 'react'
import './portfolio.css'

const data = [
  {
    id: 1,
    title: 'Job Application Tracker (MERN)',
    desc: 'Full-stack app with JWT auth, search, and filtering using React, Node, Express & MongoDB.',
    github: 'https://github.com/Arijittatai/job-application-tracker-mern',
    demo: 'https://job-application-tracker-mern.vercel.app/',
  },
  {
    id: 2,
    title: 'NutriSnap+ (AI Food Recognition)',
    desc: 'AI-powered Bengali food recognition and calorie estimation using YOLOv8 + VGG16/MobileNetV2.',
    github: 'https://github.com/Arijittatai/nutrisnap-plus',
    demo: 'https://nutrisnap-plus.onrender.com',
  },
  {
    id: 3,
    title: 'Personal Developer Portfolio',
    desc: 'Modern responsive dark-themed portfolio built with React and custom CSS.',
    github: 'https://github.com/Arijittatai/my-portfolio',
    demo: '#home',
  },
]

const Portfolio = () => {
  return (
    <section id="portfolio">
      <h5>My Recent Work</h5>
      <h2>Portfolio</h2>

      <div className="container portfolio__container">
        {data.map(({ id, title, desc, github, demo }) => (
          <article key={id} className="portfolio__item">
            <h3>{title}</h3>
            <p className="text-light">{desc}</p>
            <div className="portfolio__item-cta">
              <a href={github} className="btn" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a
                href={demo}
                className="btn btn-primary"
                target={demo.startsWith('http') ? '_blank' : '_self'}
                rel={demo.startsWith('http') ? 'noreferrer' : undefined}
              >
                Live Demo
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Portfolio