import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import './Footer.css';

const Footer = ({ onOpenPalette }) => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-left">
          <span className="footer-brand">
            Khanak Gupta<span className="emerald">.</span>
          </span>
          <span className="footer-meta">
            AI/ML Engineer &amp; Researcher · SRMIST Chennai
          </span>
        </div>

        <div className="footer-links">
          <a
            href="https://github.com/KhannakPGupta"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub size={18} />
          </a>
          <a
            href="https://linkedin.com/in/khannakpgupta"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={18} />
          </a>
          <a
            href="https://leetcode.com/u/KhannakPGupta"
            target="_blank"
            rel="noreferrer"
            aria-label="LeetCode"
          >
            <SiLeetcode size={17} />
          </a>
          <a href="mailto:kg2878@srmist.edu.in" aria-label="Email">
            <Mail size={18} />
          </a>
        </div>

        <button type="button" className="footer-cmd" onClick={onOpenPalette}>
          Press ⌘K to navigate
        </button>
      </div>
    </footer>
  );
};

export default Footer;
