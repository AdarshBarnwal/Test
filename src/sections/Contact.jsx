import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
    }, 1500);
  }

  return (
    <section id="contact" className="contact section-pad">
      <div className="contact-inner">
        <div className="contact-left">
          <p className="section-label">05. Contact</p>
          <h2 className="section-title">Let's <em>Connect</em></h2>
          <p className="contact-tagline">
            Open to freelance projects, collaborations, and interesting opportunities.
            Drop a message — I respond fast! ⚡
          </p>

          <div className="contact-info">
            <a href="mailto:adrashmk122@gmail.com" className="info-row">
              <span className="info-icon">✉</span>
              <span>adrashmk122@gmail.com</span>
            </a>
            <a href="https://github.com/AdarshBarnwal" target="_blank" rel="noreferrer" className="info-row">
              <span className="info-icon">⌁</span>
              <span>github.com/AdarshBarnwal</span>
            </a>
            <a href="https://www.linkedin.com/in/adarsh-barnwal-13a9a7111/" target="_blank" rel="noreferrer" className="info-row">
              <span className="info-icon">◈</span>
              <span>linkedin.com/in/adarsh-barnwal</span>
            </a>
            <div className="info-row static">
              <span className="info-icon">📍</span>
              <span>New Delhi, India (NITI Aayog)</span>
            </div>
          </div>

          <a href="/resume.pdf" download className="resume-download-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
            </svg>
            Download Resume
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" placeholder="Your name"
              value={form.name} onChange={handleChange} autoComplete="off" />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="your@email.com"
              value={form.email} onChange={handleChange} autoComplete="off" />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5"
              placeholder="Tell me about your project or opportunity..."
              value={form.message} onChange={handleChange} />
          </div>
          <button type="submit" className="submit-btn" disabled={status === 'sending'}>
            {status === 'sending' ? (
              <span className="sending-dots">Sending<span>.</span><span>.</span><span>.</span></span>
            ) : status === 'sent' ? (
              '✓ Message Sent!'
            ) : (
              <>Send Message <span className="btn-arrow">→</span></>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
