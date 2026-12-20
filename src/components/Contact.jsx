import { useRef, useState } from 'react';
import {
  Mail,
  Send,
  Phone,
  Copy,
  Check,
  RotateCw,
  ArrowLeft,
  MapPin,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import './Contact.css';

const RESUME_URL =
  'https://drive.google.com/file/d/1FBgLUM_3lZrcZMSfFUjD4E6Lwi_2G94o/view?usp=sharing';

const Contact = ({ onNotify, onOpenResume }) => {
  const [flipped, setFlipped] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitState, setSubmitState] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'error'
  const [copiedKey, setCopiedKey] = useState('');
  const flipperRef = useRef(null);
  const glareRef = useRef(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const copyText = (e, key, value) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    onNotify?.(`Copied ${value}`);
    setTimeout(() => setCopiedKey(''), 2000);
  };

  const handleMouseMove = (e) => {
    if (flipped || !flipperRef.current) return;
    const rect = flipperRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 9;
    const ry = (px - 0.5) * 11;

    flipperRef.current.style.transition = 'transform 0.16s ease-out';
    flipperRef.current.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    if (glareRef.current) {
      glareRef.current.style.background = `radial-gradient(circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(52, 211, 153, 0.16), rgba(217, 119, 54, 0.06) 35%, transparent 68%)`;
      glareRef.current.style.opacity = '1';
    }
  };

  const handleMouseLeave = () => {
    if (!flipped && flipperRef.current) {
      flipperRef.current.style.transition =
        'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
      flipperRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  const openFormSide = () => {
    if (glareRef.current) glareRef.current.style.opacity = '0';
    if (flipperRef.current) {
      flipperRef.current.style.transition =
        'transform 0.72s cubic-bezier(0.22, 1, 0.36, 1)';
      flipperRef.current.style.transform = 'rotateX(0deg) rotateY(180deg)';
    }
    setFlipped(true);
  };

  const openFrontSide = () => {
    if (flipperRef.current) {
      flipperRef.current.style.transition =
        'transform 0.72s cubic-bezier(0.22, 1, 0.36, 1)';
      flipperRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
    }
    setFlipped(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitState === 'sending') return;
    setSubmitState('sending');

    try {
      const res = await fetch('https://formsubmit.co/ajax/khanakgupta124@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Message from ${formData.name}`,
          _captcha: 'false',
          _template: 'table',
        }),
      });

      if (!res.ok) throw new Error('Submission failed');
      setSubmitState('sent');
      setFormData({ name: '', email: '', message: '' });
      onNotify?.('Message delivered to Khanak!');
    } catch {
      setSubmitState('error');
      onNotify?.('Could not auto-send — use the quick email fallback below.');
    }
  };

  const mailtoFallback = `mailto:khanakgupta124@gmail.com?subject=${encodeURIComponent(
    `Portfolio inquiry from ${formData.name || 'Visitor'}`
  )}&body=${encodeURIComponent(formData.message)}`;

  return (
    <section id="contact" className="section contact-section">
      {/* Consistent Editorial Topbar */}
      <div className="contact-topbar reveal-on-scroll">
        <span className="section-kicker contact-kicker">09 — Let&apos;s Collaborate</span>
        <div className="contact-rule" aria-hidden="true" />
      </div>

      <div className="contact-intro reveal-on-scroll">
        <h2 className="section-heading">Say hello — flip my card to drop a note.</h2>
        <p className="contact-sub">
          Open to AI/ML internships, applied research collaborations, and high-impact engineering teams.
        </p>
      </div>

      {/* Sculpted 3D Metallic Obsidian Business Card (Single preserve-3d flipper) */}
      <div className="bcard-stage reveal-on-scroll">
        <div className="bcard-ambient-glow" aria-hidden="true" />

        <div
          className="bcard-scene"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div
            ref={flipperRef}
            className={`bcard-flipper ${flipped ? 'is-flipped' : ''}`}
          >
            {/* ================= FRONT FACE: OBSIDIAN TITANIUM CARD ================= */}
            <div className="bcard-face bcard-front" aria-hidden={flipped}>
              <div className="bcard-accent-edge" aria-hidden="true" />
              <div ref={glareRef} className="bcard-glare" aria-hidden="true" />

              {/* Subtle Architectural Prism Watermark */}
              <svg
                className="bcard-watermark"
                viewBox="0 0 180 180"
                fill="none"
                aria-hidden="true"
              >
                <polygon
                  points="90,12 162,54 162,126 90,168 18,126 18,54"
                  stroke="rgba(52, 211, 153, 0.22)"
                  strokeWidth="1"
                />
                <polygon
                  points="90,34 142,64 142,116 90,146 38,116 38,64"
                  stroke="rgba(217, 119, 54, 0.2)"
                  strokeWidth="1"
                />
                <line
                  x1="90"
                  y1="12"
                  x2="90"
                  y2="168"
                  stroke="rgba(243, 242, 236, 0.08)"
                />
              </svg>

              {/* Card Header: Identity & Availability */}
              <div className="bcard-header">
                <div className="bcard-identity">
                  <h3 className="bcard-name">Khanak Gupta</h3>
                  <p className="bcard-role">
                    B.Tech CSE · AI/ML Lead &amp; UROP Researcher
                  </p>
                </div>

                <div className="bcard-right-badges">
                  <span className="bcard-status">
                    <i className="bcard-dot" aria-hidden="true" />
                    Open to Internships
                  </span>
                  <span className="bcard-location">
                    <MapPin size={12} /> Chennai, India
                  </span>
                </div>
              </div>

              {/* Clear, Spacious, Zero-Truncation Contact Details */}
              <div className="bcard-details-list">
                <div className="bcard-detail-row">
                  <a
                    href="mailto:kg2878@srmist.edu.in"
                    className="bcard-detail-link"
                  >
                    <span className="bcard-detail-icon emerald">
                      <Mail size={16} />
                    </span>
                    <span className="bcard-detail-meta">
                      <span className="bcard-detail-label">SRM Email</span>
                      <span className="bcard-detail-val">kg2878@srmist.edu.in</span>
                    </span>
                  </a>
                  <button
                    type="button"
                    className={`bcard-copy-btn ${copiedKey === 'srm' ? 'copied' : ''}`}
                    onClick={(e) => copyText(e, 'srm', 'kg2878@srmist.edu.in')}
                    aria-label="Copy SRM email"
                  >
                    {copiedKey === 'srm' ? (
                      <>
                        <Check size={13} /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={13} /> Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="bcard-detail-row">
                  <a
                    href="mailto:khanakgupta124@gmail.com"
                    className="bcard-detail-link"
                  >
                    <span className="bcard-detail-icon copper">
                      <Mail size={16} />
                    </span>
                    <span className="bcard-detail-meta">
                      <span className="bcard-detail-label">Personal Email</span>
                      <span className="bcard-detail-val">
                        khanakgupta124@gmail.com
                      </span>
                    </span>
                  </a>
                  <button
                    type="button"
                    className={`bcard-copy-btn ${copiedKey === 'personal' ? 'copied' : ''}`}
                    onClick={(e) =>
                      copyText(e, 'personal', 'khanakgupta124@gmail.com')
                    }
                    aria-label="Copy personal email"
                  >
                    {copiedKey === 'personal' ? (
                      <>
                        <Check size={13} /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={13} /> Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="bcard-detail-row">
                  <a href="tel:+919667749615" className="bcard-detail-link">
                    <span className="bcard-detail-icon emerald">
                      <Phone size={16} />
                    </span>
                    <span className="bcard-detail-meta">
                      <span className="bcard-detail-label">Phone</span>
                      <span className="bcard-detail-val">+91 96677 49615</span>
                    </span>
                  </a>
                  <button
                    type="button"
                    className={`bcard-copy-btn ${copiedKey === 'phone' ? 'copied' : ''}`}
                    onClick={(e) => copyText(e, 'phone', '+91 96677 49615')}
                    aria-label="Copy phone number"
                  >
                    {copiedKey === 'phone' ? (
                      <>
                        <Check size={13} /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={13} /> Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Card Footer: Subtle Seal + Flip CTA */}
              <div className="bcard-footer">
                <span className="bcard-monogram">KG · SRMIST &apos;29</span>
                <button
                  type="button"
                  className="bcard-flip-cta"
                  onClick={openFormSide}
                >
                  <RotateCw size={14} /> Write a Message
                </button>
              </div>
            </div>

            {/* ================= BACK FACE: BUILT-IN AJAX MESSAGE FORM ================= */}
            <div className="bcard-face bcard-back" aria-hidden={!flipped}>
              <div className="bcard-accent-edge copper" aria-hidden="true" />

              <div className="bcard-back-head">
                <div>
                  <span className="bcard-back-kicker">DIRECT DISPATCH</span>
                  <h3 className="bcard-back-title">Send Khanak a note</h3>
                </div>
                <button
                  type="button"
                  className="bcard-back-btn"
                  onClick={openFrontSide}
                >
                  <ArrowLeft size={14} /> Card Front
                </button>
              </div>

              {submitState === 'sent' ? (
                <div className="bcard-sent-state">
                  <div className="bcard-sent-icon">
                    <CheckCircle2 size={32} />
                  </div>
                  <h4>Message delivered!</h4>
                  <p>
                    Thanks for reaching out — your note was sent directly to{' '}
                    <strong>khanakgupta124@gmail.com</strong>.
                  </p>
                  <div className="bcard-sent-actions">
                    <button
                      type="button"
                      className="bcard-back-btn"
                      onClick={() => setSubmitState('idle')}
                    >
                      Send Another Note
                    </button>
                    <button
                      type="button"
                      className="bcard-submit-btn"
                      onClick={openFrontSide}
                    >
                      <ArrowLeft size={14} /> Back to Card Front
                    </button>
                  </div>
                </div>
              ) : (
                <form className="bcard-form" onSubmit={handleSubmit}>
                  <div className="bcard-form-row">
                    <div className="bcard-field">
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

                    <div className="bcard-field">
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
                  </div>

                  <div className="bcard-field">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows="4"
                      placeholder="Tell me about an internship, research collaboration, or project..."
                      required
                      value={formData.message}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="bcard-form-foot">
                    {submitState === 'error' ? (
                      <a href={mailtoFallback} className="bcard-fallback-link">
                        Send via Email App instead <ArrowUpRight size={13} />
                      </a>
                    ) : (
                      <span className="bcard-route-hint">
                        Delivers to khanakgupta124@gmail.com
                      </span>
                    )}

                    <button
                      type="submit"
                      className="bcard-submit-btn"
                      disabled={submitState === 'sending'}
                    >
                      {submitState === 'sending' ? (
                        'Sending...'
                      ) : (
                        <>
                          Send Message <Send size={14} />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Clean Symmetrical Social Links Strip Below the Card */}
        <div className="bcard-socials">
          <a
            href="https://linkedin.com/in/khannakpgupta"
            target="_blank"
            rel="noreferrer"
            className="bcard-social-pill"
          >
            <FaLinkedin size={15} /> LinkedIn <ArrowUpRight size={13} />
          </a>
          <a
            href="https://github.com/KhannakPGupta"
            target="_blank"
            rel="noreferrer"
            className="bcard-social-pill"
          >
            <FaGithub size={15} /> GitHub <ArrowUpRight size={13} />
          </a>
          <a
            href="https://leetcode.com/u/KhannakPGupta"
            target="_blank"
            rel="noreferrer"
            className="bcard-social-pill"
          >
            <SiLeetcode size={14} /> LeetCode · 180+ <ArrowUpRight size={13} />
          </a>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noreferrer"
            className="bcard-social-pill accent"
            onClick={(e) => {
              if (onOpenResume && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                onOpenResume();
              }
            }}
          >
            Resume PDF <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
