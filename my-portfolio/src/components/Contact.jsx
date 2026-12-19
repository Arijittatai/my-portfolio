import React, { useRef } from 'react'
import './contact.css'
import { MdOutlineEmail } from 'react-icons/md'
import { BsLinkedin } from 'react-icons/bs'
import emailjs from '@emailjs/browser'

const Contact = () => {
  const form = useRef()

  const sendEmail = (e) => {
    e.preventDefault()

    emailjs
      .sendForm(
        'service_wig7x76', 
        'template_30bncyi',     
        form.current,
        { publicKey: 'QjuujwJl1iiuCtu9m' } 
      )
      .then(
        () => {
          alert('Message sent successfully!')
          e.target.reset()
        },
        (error) => {
          alert('Failed to send message: ' + error.text)
        }
      )
  }

  return (
    <section id="contact">
      <h5>Get In Touch</h5>
      <h2>Contact Me</h2>

      <div className="container contact__container">
        <div className="contact__options">
          <article className="contact__option">
            <MdOutlineEmail className="contact__option-icon" />
            <h4>Email</h4>
            <h5>arijitgantait974@gmail.com</h5>
            <a href="mailto:arijitgantait974@gmail.com">Send a message</a>
          </article>

          <article className="contact__option">
            <BsLinkedin className="contact__option-icon" />
            <h4>LinkedIn</h4>
            <h5>Connect with me</h5>
            <a href="https://www.linkedin.com/in/arijit-gantait" target="_blank" rel="noreferrer">
              View Profile
            </a>
          </article>
        </div>

        <form ref={form} onSubmit={sendEmail}>
          <input type="text" name="name" placeholder="Your Full Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea
            name="message"
            rows="7"
            placeholder="Your Message"
            required
          ></textarea>
          <button type="submit" className="btn btn-primary">
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact