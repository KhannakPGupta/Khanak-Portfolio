import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Download,
  ExternalLink,
  Copy,
  Check,
  FileText,
  Mail,
  GraduationCap,
  Sparkles,
  FlaskConical,
  Briefcase,
  Code2,
} from 'lucide-react';
import './ResumeVault.css';

const RESUME_DRIVE_ID = '1FBgLUM_3lZrcZMSfFUjD4E6Lwi_2G94o';
const RESUME_VIEW_URL = `https://drive.google.com/file/d/${RESUME_DRIVE_ID}/view?usp=sharing`;
const RESUME_PREVIEW_URL = `https://drive.google.com/file/d/${RESUME_DRIVE_ID}/preview`;
const RESUME_DOWNLOAD_URL = `https://drive.google.com/uc?export=download&id=${RESUME_DRIVE_ID}`;

const QUICK_HIGHLIGHTS = [
  {
    icon: GraduationCap,
    tone: 'emerald',
    label: 'SRMIST · B.Tech CSE ’29',
    value: '9.88 CGPA',
  },
  {
    icon: Sparkles,
    tone: 'copper',
    label: 'SRM Insider Community',
    value: 'AI/ML Lead',
  },
  {
    icon: FlaskConical,
    tone: 'emerald',
    label: 'UROP Research · SRMIST',
    value: 'Privacy-Preserving Edge Health AI',
  },
  {
    icon: Briefcase,
    tone: 'copper',
    label: 'SRM Placfv’s',
    value: 'Corporate Member',
  },
  {
    icon: Code2,
    tone: 'emerald',
    label: 'Problem Solving & DSA',
    value: '180+ LeetCode Solved',
  },
];

const ResumeVault = ({ onClose, onNotify }) => {
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(RESUME_VIEW_URL);
    setCopiedLink(true);
    onNotify?.('Copied resume link');
    setTimeout(() => setCopiedLink(false), 1900);
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('kg2878@srmist.edu.in');
    setCopiedEmail(true);
    onNotify?.('Copied kg2878@srmist.edu.in');
    setTimeout(() => setCopiedEmail(false), 1900);
  };

  const handleJumpContact = () => {
    onClose();
    setTimeout(() => {
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return createPortal(
    <div
      className="resume-vault-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Khanak Gupta Resume Preview"
    >
      <div className="resume-vault-aura" aria-hidden="true" />

      <div
        className="resume-vault-sheet"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Topbar */}
        <div className="rv-topbar">
          <div className="rv-title-cluster">
            <span className="rv-badge">
              <FileText size={13} /> RESUME · PDF
            </span>
            <h2 className="rv-heading">Khanak Gupta</h2>
            <span className="rv-chip">AI/ML Engineer &amp; Researcher</span>
          </div>

          <div className="rv-actions">
            <a
              href={RESUME_DOWNLOAD_URL}
              target="_blank"
              rel="noreferrer"
              className="rv-btn rv-btn-primary"
            >
              <Download size={14} /> Download PDF
            </a>
            <a
              href={RESUME_VIEW_URL}
              target="_blank"
              rel="noreferrer"
              className="rv-btn rv-btn-ghost"
            >
              Open in Drive <ExternalLink size={13} />
            </a>
            <button
              type="button"
              className="rv-btn rv-btn-ghost"
              onClick={handleCopyLink}
            >
              {copiedLink ? <Check size={13} /> : <Copy size={13} />}
              {copiedLink ? 'Copied' : 'Copy Link'}
            </button>
            <button
              type="button"
              className="rv-close-btn"
              onClick={onClose}
              aria-label="Close resume preview"
            >
              <X size={15} />
              <span>Esc</span>
            </button>
          </div>
        </div>

        {/* Main Body: Live Embedded PDF + Recruiter Quick-Scan Sidebar */}
        <div className="rv-body-grid">
          <div className="rv-pdf-shell">
            {!iframeLoaded && (
              <div className="rv-pdf-skeleton" aria-hidden="true">
                <div className="rv-skel-spinner" />
                <span>Loading resume document…</span>
              </div>
            )}
            <iframe
              src={RESUME_PREVIEW_URL}
              title="Khanak Gupta Resume PDF"
              className={`rv-pdf-iframe ${iframeLoaded ? 'loaded' : ''}`}
              allow="autoplay"
              onLoad={() => setIframeLoaded(true)}
            />
          </div>

          <aside className="rv-sidebar">
            <div className="rv-sidebar-top">
              <span className="rv-side-kicker">AT A GLANCE</span>
              <ul className="rv-highlight-list">
                {QUICK_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.label} className="rv-highlight-item">
                      <span className={`rv-hi-icon ${item.tone}`}>
                        <Icon size={15} />
                      </span>
                      <div className="rv-hi-text">
                        <span className="rv-hi-value">{item.value}</span>
                        <span className="rv-hi-label">{item.label}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="rv-focus-block">
                <span className="rv-side-kicker">CORE FOCUS</span>
                <div className="rv-focus-chips">
                  <span>Explainable ML</span>
                  <span>Multimodal &amp; OCR</span>
                  <span>Federated Edge AI</span>
                  <span>RAG Systems</span>
                  <span>FastAPI &amp; React</span>
                </div>
              </div>
            </div>

            <div className="rv-sidebar-foot">
              <button
                type="button"
                className="rv-contact-btn"
                onClick={handleCopyEmail}
              >
                {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedEmail ? 'Copied SRM Email' : 'kg2878@srmist.edu.in'}</span>
              </button>
              <button
                type="button"
                className="rv-contact-btn secondary"
                onClick={handleJumpContact}
              >
                <Mail size={14} />
                <span>Drop a Note</span>
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ResumeVault;
