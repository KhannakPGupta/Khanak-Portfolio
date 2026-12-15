import { useState } from 'react';
import { Mail, Send, Phone, Copy, Check } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import Tilt3D from './Tilt3D';
import './Contact.css';

const Contact = ({ onNotify }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [copiedKey, setCopiedKey] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const copyText = (key, value) => {
    navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    onNotify?.(`Copied: ${value}`);
    setTimeout(() => setCopiedKey(''), 2000);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="section-header reveal-on-scroll">
        <div>
          <span className="section-kicker">07 / Let&apos;s Collaborate</span>
          <h2 className="section-heading">Get in Touch</h2>
        </div>
        <p className="section-subtitle">
          Open to AI/ML internships, applied research collaborations, and high-impact engineering teams.
        </p>
      </div>

      <Tilt3D maxTilt={2.5} className="slab contact-slab reveal-on-scroll">
        <div className="contact-grid">
          <form
            className="contact-form"
            action="https://formsubmit.co/khanakgupta124@gmail.com"
            method="POST"
          >
            <input type="text" name="_honey" style={{ display: 'none' }} />
            <input type="hidden" name="_captcha" value="false" />

            <div className="form-field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Your name"
                required
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                placeholder="Tell me about an internship, research idea, or project..."
                required
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-emerald contact-submit">
              Send Message <Send size={15} />
            </button>
          </form>

          <div className="contact-direct">
            <h3 className="direct-heading">Direct Channels</h3>
            <p className="direct-sub">
              Prefer skipping the form? Copy an email directly or connect across platforms.
            </p>

            <div className="direct-cards">
              <div className="direct-card">
                <a href="mailto:kg2878@srmist.edu.in" className="direct-card-main">
                  <span className="direct-icon">
                    <Mail size={18} />
                  </span>
                  <span className="direct-text">
                    <strong>SRM Email</strong>
                    <span>kg2878@srmist.edu.in</span>
                  </span>
                </a>
                <button
                  type="button"
                  className="copy-mini-btn"
                  onClick={() => copyText('srm', 'kg2878@srmist.edu.in')}
                  aria-label="Copy SRM email"
                >
                  {copiedKey === 'srm' ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              <div className="direct-card">
                <a href="mailto:khanakgupta124@gmail.com" className="direct-card-main">
                  <span className="direct-icon">
                    <Mail size={18} />
                  </span>
                  <span className="direct-text">
                    <strong>Personal Email</strong>
                    <span>khanakgupta124@gmail.com</span>
                  </span>
                </a>
                <button
                  type="button"
                  className="copy-mini-btn"
                  onClick={() => copyText('personal', 'khanakgupta124@gmail.com')}
                  aria-label="Copy personal email"
                >
                  {copiedKey === 'personal' ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              <a href="tel:+919667749615" className="direct-card single">
                <span className="direct-icon">
                  <Phone size={18} />
                </span>
                <span className="direct-text">
                  <strong>Phone</strong>
                  <span>+91 96677 49615</span>
                </span>
              </a>

              <div className="direct-social-grid">
                <a
                  href="https://linkedin.com/in/khannakpgupta"
                  target="_blank"
                  rel="noreferrer"
                  className="direct-social-chip"
                >
                  <FaLinkedin size={16} /> LinkedIn
                </a>
                <a
                  href="https://github.com/KhannakPGupta"
                  target="_blank"
                  rel="noreferrer"
                  className="direct-social-chip"
                >
                  <FaGithub size={16} /> GitHub
                </a>
                <a
                  href="https://leetcode.com/u/KhannakPGupta"
                  target="_blank"
                  rel="noreferrer"
                  className="direct-social-chip"
                >
                  <SiLeetcode size={15} /> LeetCode
                </a>
              </div>
            </div>
          </div>
        </div>
      </Tilt3D>
    </section>
  );
};

export default Contact;
