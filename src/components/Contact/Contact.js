import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';
import { emailjsConfig } from '../../config/emailjsConfig';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init(emailjsConfig.PUBLIC_KEY);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please fill in all fields');
      setIsLoading(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email');
      setIsLoading(false);
      return;
    }

    // Send email using EmailJS
    emailjs
      .send(emailjsConfig.SERVICE_ID, emailjsConfig.TEMPLATE_ID, {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        to_email: emailjsConfig.TO_EMAIL,
      })
      .then(
        (response) => {
          console.log('Email sent successfully:', response);
          setSubmitted(true);
          setFormData({ name: '', email: '', message: '' });
          setIsLoading(false);

          // Hide success message after 5 seconds
          setTimeout(() => {
            setSubmitted(false);
          }, 5000);
        },
        (error) => {
          console.error('Failed to send email:', error);
          setError('Failed to send message. Please try again later.');
          setIsLoading(false);
        }
      );
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="section-divider"></div>

        <p className="contact-intro">
          I'd love to hear from you! Whether you have a question, want to collaborate, or just
          want to say hello, feel free to reach out using the form below or through any of my
          social media channels.
        </p>

        <div className="contact-content">
          <form className="contact-form" onSubmit={handleSubmit}>
            {submitted && <div className="success-message">✓ Message sent successfully!</div>}
            {error && <div className="error-message">✗ {error}</div>}

            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Your message here..."
                rows="6"
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>

            <button type="submit" className="submit-btn" disabled={isLoading}>
              {isLoading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>

        <div className="contact-links">
          <p className="contact-links-title">Or connect with me directly:</p>
          <div className="social-buttons">
            <a
              href="https://github.com/jakemusico"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn github"
              title="GitHub"
            >
              GitHub
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=jake.musico@urios.edu.ph"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn email"
              title="Email"
            >
              Email Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
