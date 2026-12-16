import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import {
  Award,
  BadgeCheck,
  ExternalLink,
  FileText,
  Maximize2,
  ShieldCheck,
  X,
  CheckCircle2,
} from 'lucide-react';
import Tilt3D from './Tilt3D';
import './Certifications.css';

const CREDENTIALS = [
  {
    id: 'ml-specialization',
    kind: 'SPECIALIZATION CERTIFICATE · 3 COURSES',
    tag: 'AI / ML',
    monogram: 'ML',
    tone: 'emerald',
    title: 'Machine Learning Specialization',
    organization: 'DeepLearning.AI & Stanford Online (Stanford University)',
    organizationDetails:
      'Joint online specialization by DeepLearning.AI and Stanford Online (Stanford University), delivered via Coursera.',
    signatory:
      'Andrew Ng — Founder, DeepLearning.AI & Adjunct Professor, Stanford University',
    date: 'Issued Jun 24, 2026',
    credentialId: 'W3U7RRGTIU2V',
    verifyLabel: 'Verify on Coursera',
    verifyUrl: 'https://coursera.org/verify/specialization/W3U7RRGTIU2V',
    documents: [
      {
        id: 'cert',
        label: 'Certificate',
        viewUrl:
          'https://drive.google.com/file/d/1_UmPdaVQR-FxG8nl8FZqtokysduMbk1r/view?usp=sharing',
        previewUrl:
          'https://drive.google.com/file/d/1_UmPdaVQR-FxG8nl8FZqtokysduMbk1r/preview',
      },
    ],
    tabLabel: '3 Courses',
    detailsHeading: 'Completed Courses',
    detailsList: [
      'Supervised Machine Learning: Regression and Classification',
      'Advanced Learning Algorithms (Neural Networks & Decision Trees)',
      'Unsupervised Learning, Recommenders & Reinforcement Learning',
    ],
    appliedIn: ['The Last CEO (XGBoost)', 'GeoImpact Risk Engine', 'Movie Recommender'],
    ctaLabel: 'Inspect Certificate',
  },
  {
    id: 'finlatics-mrep',
    kind: 'CERTIFICATE + FOUNDER LOR',
    tag: 'MARKET RESEARCH',
    monogram: 'FN',
    tone: 'copper',
    title: 'Market Research Analyst · MREP',
    organization: 'Finlatics (Fincrux Technologies LLP)',
    organizationDetails:
      'Fincrux Technologies LLP (Finlatics) — DPIIT-recognized Startup under the Ministry of Commerce & Industry, Government of India, incubated at Atal Incubation Centre – NMIMS (Atal Innovation Mission, NITI Aayog, Govt. of India).',
    signatory: 'Nisant Mohta — Founder, Finlatics (Fincrux Technologies LLP)',
    date: '02 Mar 2026 – 06 May 2026',
    credentialId: 'MREP-968873dfb9d222f0',
    verifyLabel: 'Verify Credential',
    verifyUrl: 'https://finlatics.com/credentialscheck',
    documents: [
      {
        id: 'cert',
        label: 'Certificate',
        viewUrl:
          'https://drive.google.com/file/d/1ilxehOqwAA7Q7Da8BxtEih7v-tqVr_QT/view?usp=sharing',
        previewUrl:
          'https://drive.google.com/file/d/1ilxehOqwAA7Q7Da8BxtEih7v-tqVr_QT/preview',
      },
      {
        id: 'lor',
        label: "Founder's LoR",
        viewUrl:
          'https://drive.google.com/file/d/10N_HgGrWIJHgshwEMgyk-a51ypl9r8wi/view?usp=sharing',
        previewUrl:
          'https://drive.google.com/file/d/10N_HgGrWIJHgshwEMgyk-a51ypl9r8wi/preview',
      },
    ],
    tabLabel: 'Endorsed Skills',
    detailsHeading: 'Certificate & Founder Endorsement Highlights',
    detailsList: [
      'Business model canvassing & multi-angle startup evaluation',
      'Market size estimation, hypothesis, alpha & beta product testing',
      'Minimum Viable Product (MVP) launch & marketing–fundraising linkages',
    ],
    appliedIn: ['The Last CEO (Strategy Sim)', 'GeoImpact (Economic Risk)'],
    ctaLabel: 'Inspect Certificate',
  },
];

const Certifications = () => {
  const [cardViews, setCardViews] = useState({
    'ml-specialization': 'overview',
    'finlatics-mrep': 'overview',
  });
  const [activeVaultId, setActiveVaultId] = useState(null);
  const [activeDocIdx, setActiveDocIdx] = useState(0);

  const cardRefs = useRef({});
  const overlayRef = useRef(null);
  const sheetRef = useRef(null);
  const closingRef = useRef(false);

  const activeCred = activeVaultId
    ? CREDENTIALS.find((c) => c.id === activeVaultId)
    : null;
  const activeDoc = activeCred
    ? activeCred.documents[activeDocIdx] || activeCred.documents[0]
    : null;

  const toggleCardTab = (id, tab) => {
    setCardViews((prev) => ({ ...prev, [id]: tab }));
  };

  const openVault = (credId, docIndex = 0) => {
    closingRef.current = false;
    setActiveDocIdx(docIndex);
    setActiveVaultId(credId);
  };

  // FLIP Morph Expansion into Full-Screen Credential Document Vault
  useLayoutEffect(() => {
    if (!activeVaultId || !sheetRef.current) return;
    const triggerEl = cardRefs.current[activeVaultId];
    if (!triggerEl) return;

    const src = triggerEl.getBoundingClientRect();
    const dst = sheetRef.current.getBoundingClientRect();
    const dx = src.left + src.width / 2 - (dst.left + dst.width / 2);
    const dy = src.top + src.height / 2 - (dst.top + dst.height / 2);
    const sx = Math.max(0.28, src.width / dst.width);
    const sy = Math.max(0.28, src.height / dst.height);

    overlayRef.current?.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 280,
      easing: 'ease-out',
      fill: 'both',
    });

    sheetRef.current.animate(
      [
        {
          transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`,
          opacity: 0.65,
        },
        {
          transform: 'translate3d(0, 0, 0) scale(1, 1)',
          opacity: 1,
        },
      ],
      {
        duration: 440,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        fill: 'both',
      }
    );
  }, [activeVaultId]);

  const closeVault = useCallback(() => {
    if (closingRef.current || !activeVaultId) return;
    closingRef.current = true;

    const sheet = sheetRef.current;
    const triggerEl = cardRefs.current[activeVaultId];
    if (sheet && triggerEl) {
      const fromRect = sheet.getBoundingClientRect();
      const toRect = triggerEl.getBoundingClientRect();
      const dx = toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2);
      const dy = toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2);
      const sx = Math.max(0.26, toRect.width / fromRect.width);
      const sy = Math.max(0.26, toRect.height / fromRect.height);

      overlayRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 220,
        easing: 'ease-out',
        fill: 'forwards',
      });

      const anim = sheet.animate(
        [
          { transform: 'translate3d(0, 0, 0) scale(1, 1)', opacity: 1 },
          {
            transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`,
            opacity: 0.15,
          },
        ],
        {
          duration: 260,
          easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
          fill: 'forwards',
        }
      );

      anim.onfinish = () => {
        closingRef.current = false;
        setActiveVaultId(null);
      };
      return;
    }

    closingRef.current = false;
    setActiveVaultId(null);
  }, [activeVaultId]);

  useEffect(() => {
    if (!activeVaultId) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') closeVault();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeVaultId, closeVault]);

  return (
    <section id="certifications" className="section certifications-section">
      {/* Consistent Editorial Topbar */}
      <div className="cert-topbar reveal-on-scroll">
        <span className="section-kicker cert-kicker">
          07 — Certifications &amp; Recognition
        </span>
        <div className="cert-rule" aria-hidden="true" />
        <span className="cert-topbar-hint">
          Toggle syllabus or inspect official signed documents
        </span>
      </div>

      <div className="cert-heading-row reveal-on-scroll">
        <h2 className="section-heading">Verified credentials &amp; letters</h2>
        <p className="cert-subhint">
          Click either plaque to preview the official signed certificate or founder&apos;s letter of recommendation live
        </p>
      </div>

      {/* Symmetrical 2-Column Interactive Metallic Credential Plaques */}
      <div className="cert-grid reveal-on-scroll">
        {CREDENTIALS.map((cred) => {
          const view = cardViews[cred.id] || 'overview';
          const primaryDoc = cred.documents[0];
          const secondaryDoc = cred.documents[1];

          return (
            <div
              key={cred.id}
              ref={(el) => {
                cardRefs.current[cred.id] = el;
              }}
              className="cert-slot"
            >
              <Tilt3D
                maxTilt={4}
                glareColor={
                  cred.tone === 'copper'
                    ? 'rgba(217, 119, 54, 0.15)'
                    : 'rgba(16, 185, 129, 0.15)'
                }
                className={`slab cert-plaque ${cred.tone}`}
              >
                <div className="cert-foil-sheen" aria-hidden="true" />

                <div className="cert-plaque-inner">
                  {/* Top Header: Monogram Seal + Verified Kind + Inline Switcher */}
                  <div className="cert-plaque-head">
                    <div className="cert-seal-group">
                      <div className={`cert-monogram ${cred.tone}`}>
                        {cred.monogram}
                      </div>
                      <div className="cert-kind-wrap">
                        <span className={`cert-kind ${cred.tone}`}>
                          {cred.tone === 'emerald' ? (
                            <BadgeCheck size={13} />
                          ) : (
                            <Award size={13} />
                          )}
                          {cred.kind}
                        </span>
                        <span className="cert-date">{cred.date}</span>
                      </div>
                    </div>

                    <div
                      className="cert-inline-tabs"
                      role="tablist"
                      aria-label={`Inspect ${cred.title}`}
                    >
                      <button
                        type="button"
                        className={`cert-tab-btn ${view === 'overview' ? 'active' : ''}`}
                        onClick={() => toggleCardTab(cred.id, 'overview')}
                      >
                        Overview
                      </button>
                      <button
                        type="button"
                        className={`cert-tab-btn ${view === 'details' ? 'active' : ''}`}
                        onClick={() => toggleCardTab(cred.id, 'details')}
                      >
                        {cred.tabLabel}
                      </button>
                    </div>
                  </div>

                  {/* Main Body: Title + Full Organization Details OR Courses/Highlights */}
                  {view === 'overview' ? (
                    <div className="cert-body-view">
                      <h3 className="cert-title">{cred.title}</h3>
                      <p className="cert-org-primary">{cred.organization}</p>
                      <p className="cert-org-full">{cred.organizationDetails}</p>
                      <div className="cert-signatory">
                        <ShieldCheck size={14} className={cred.tone} />
                        <span>{cred.signatory}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="cert-body-view">
                      <h3 className="cert-title">{cred.title}</h3>
                      <span className={`cert-list-kicker ${cred.tone}`}>
                        {cred.detailsHeading}
                      </span>
                      <ul className="cert-details-list">
                        {cred.detailsList.map((item) => (
                          <li key={item}>
                            <CheckCircle2 size={14} className={`cert-check ${cred.tone}`} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="cert-applied-row">
                        <span className="cert-applied-lbl">APPLIED IN:</span>
                        <div className="cert-applied-chips">
                          {cred.appliedIn.map((proj) => (
                            <span key={proj}>{proj}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Footer Action Bar */}
                  <div className="cert-plaque-foot">
                    <button
                      type="button"
                      className={`cert-inspect-btn ${cred.tone}`}
                      onClick={() => openVault(cred.id, 0)}
                    >
                      <Maximize2 size={13} /> {cred.ctaLabel}
                    </button>

                    <div className="cert-foot-links">
                      {secondaryDoc && (
                        <button
                          type="button"
                          className="cert-link-btn"
                          onClick={() => openVault(cred.id, 1)}
                        >
                          <FileText size={13} /> {secondaryDoc.label}
                        </button>
                      )}
                      {cred.verifyUrl && (
                        <a
                          href={cred.verifyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="cert-link-btn"
                        >
                          Verify ID <ExternalLink size={12} />
                        </a>
                      )}
                      {!secondaryDoc && (
                        <a
                          href={primaryDoc.viewUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="cert-link-btn"
                        >
                          <FileText size={13} /> Open PDF
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Tilt3D>
            </div>
          );
        })}
      </div>

      {/* FULL-SCREEN FLIP EXPANDED CREDENTIAL DOCUMENT VAULT (LIVE PDF VIEWER) */}
      {activeCred &&
        activeDoc &&
        createPortal(
          <div
            ref={overlayRef}
            className="cert-vault-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-vault-title"
            onClick={closeVault}
          >
            <div className="cert-vault-aura" aria-hidden="true" />

            <div
              ref={sheetRef}
              className={`cert-vault-sheet ${activeCred.tone}`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Vault Bar */}
              <div className="vault-topbar">
                <div className="vault-meta">
                  <span className={`cert-kind ${activeCred.tone}`}>
                    {activeCred.kind}
                  </span>
                  <span className="vault-serial">ID: {activeCred.credentialId}</span>
                </div>

                <div className="vault-top-right">
                  {activeCred.documents.length > 1 && (
                    <div
                      className="cert-inline-tabs"
                      role="tablist"
                      aria-label="Switch document"
                    >
                      {activeCred.documents.map((doc, idx) => (
                        <button
                          key={doc.id}
                          type="button"
                          className={`cert-tab-btn ${activeDocIdx === idx ? 'active' : ''}`}
                          onClick={() => setActiveDocIdx(idx)}
                        >
                          {doc.label}
                        </button>
                      ))}
                    </div>
                  )}
                  <button
                    type="button"
                    className="vault-close-btn"
                    onClick={closeVault}
                    aria-label="Close document preview"
                  >
                    <X size={15} /> Close
                  </button>
                </div>
              </div>

              {/* Split Vault Body: Live Official Document Preview Left + Full Org Dossier Right */}
              <div className="vault-body-grid">
                {/* LEFT: Live Embedded Official PDF */}
                <div className="vault-doc-frame">
                  <iframe
                    key={activeDoc.previewUrl}
                    src={activeDoc.previewUrl}
                    title={`${activeCred.title} — ${activeDoc.label}`}
                    className="vault-iframe"
                    allow="autoplay"
                  />
                </div>

                {/* RIGHT: Complete Verified Details */}
                <div className="vault-info-col">
                  <div className="vault-info-main">
                    <span className="vault-date">{activeCred.date}</span>
                    <h3 id="cert-vault-title" className="vault-title">
                      {activeCred.title}
                    </h3>
                    <p className="vault-org">{activeCred.organization}</p>

                    <div className="vault-block">
                      <span className="vault-kicker">Organization &amp; Accreditation</span>
                      <p className="vault-text">{activeCred.organizationDetails}</p>
                    </div>

                    <div className="vault-block">
                      <span className="vault-kicker">Signed &amp; Endorsed By</span>
                      <p className="vault-text strong">{activeCred.signatory}</p>
                    </div>

                    <div className="vault-block">
                      <span className="vault-kicker">{activeCred.detailsHeading}</span>
                      <ul className="cert-details-list">
                        {activeCred.detailsList.map((item) => (
                          <li key={item}>
                            <CheckCircle2
                              size={14}
                              className={`cert-check ${activeCred.tone}`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="vault-actions">
                    <a
                      href={activeDoc.viewUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`cert-inspect-btn ${activeCred.tone}`}
                    >
                      <FileText size={14} /> Open {activeDoc.label} PDF
                      <ExternalLink size={13} />
                    </a>
                    {activeCred.verifyUrl && (
                      <a
                        href={activeCred.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="vault-verify-btn"
                      >
                        {activeCred.verifyLabel} <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default Certifications;
