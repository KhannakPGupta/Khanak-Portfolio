import { useState } from 'react';
import Tilt3D from './Tilt3D';
import './About.css';

const ABOUT_PILLARS = [
  {
    id: 'transparent',
    keyword: 'transparent',
    index: '01',
    kicker: 'GLASS-BOX THINKING',
    title: 'AI that shows its reasoning',
    body: "Accuracy alone isn't enough for me. Whether forecasting business strategy or auditing carbon claims, I build models that explain why they made a call.",
    tone: 'emerald',
  },
  {
    id: 'human',
    keyword: 'human-first',
    index: '02',
    kicker: 'PEOPLE & PLANET',
    title: 'Shaped by leadership & sustainability',
    body: "Two years leading school sustainability drives and speaking on an ICSE panel, now leading ML sessions at SRM Insider and corporate outreach at Placfv's.",
    tone: 'copper',
  },
  {
    id: 'shipped',
    keyword: 'shipped',
    index: '03',
    kicker: 'NOTEBOOK TO PRODUCT',
    title: 'Built to leave the lab',
    body: "Winning 'Best Project' and 'Best Team Lead' across 30+ builders alongside a 9.88 CGPA — I love taking ideas all the way to fast, live products.",
    tone: 'emerald',
  },
];

const About = () => {
  const [activeId, setActiveId] = useState('transparent');

  const renderKeyword = (item) => {
    const isActive = item.id === activeId;
    return (
      <button
        type="button"
        className={`about-kw ${item.tone} ${isActive ? 'active' : ''}`}
        onMouseEnter={() => setActiveId(item.id)}
        onFocus={() => setActiveId(item.id)}
        onClick={() => setActiveId(item.id)}
      >
        {item.keyword}
      </button>
    );
  };

  return (
    <section id="about" className="section about-section">
      <div className="about-topbar reveal-on-scroll">
        <span className="section-kicker about-kicker">01 — About</span>
        <div className="about-rule" aria-hidden="true" />
        <span className="about-hint">hover keywords or cards</span>
      </div>

      <div className="about-split-grid">
        {/* LEFT: Punchy Headline + Interactive Keyword Lens + Concise Personal Footnote */}
        <div className="about-left reveal-on-scroll">
          <div className="about-left-copy">
            <h2 className="about-headline">
              Curiosity got me into code.
              <br />
              <span className="about-headline-accent">Impact</span> keeps me building.
            </h2>

            <p className="about-lens-copy">
              I&apos;m most energized in the space between raw algorithms and the people who
              actually live with them — crafting AI that stays {renderKeyword(ABOUT_PILLARS[0])},
              feels {renderKeyword(ABOUT_PILLARS[1])}, and actually gets{' '}
              {renderKeyword(ABOUT_PILLARS[2])} out of the notebook.
            </p>
          </div>

          <div className="about-footnote">
            <span>FARIDABAD → CHENNAI</span>
            <span className="foot-dot emerald" aria-hidden="true">·</span>
            <span>EN · HI · DE · ES</span>
            <span className="foot-dot copper" aria-hidden="true">·</span>
            <span>REWRITING THE CODE</span>
          </div>
        </div>

        {/* RIGHT: 3 Meaningful Bidirectionally-Linked Story Strips (All Crisp & Visible Together) */}
        <div className="about-strips reveal-on-scroll">
          {ABOUT_PILLARS.map((item) => {
            const isActive = item.id === activeId;
            return (
              <Tilt3D
                key={item.id}
                maxTilt={4}
                glareColor={
                  item.tone === 'copper'
                    ? 'rgba(217, 119, 54, 0.16)'
                    : 'rgba(16, 185, 129, 0.16)'
                }
                onClick={() => setActiveId(item.id)}
                className={`slab about-strip ${item.tone} ${isActive ? 'active' : ''}`}
              >
                <div
                  className="about-strip-inner"
                  onMouseEnter={() => setActiveId(item.id)}
                >
                  <div className="about-strip-top">
                    <span className={`about-strip-kicker ${item.tone}`}>
                      {item.index} · {item.kicker}
                    </span>
                    <span className={`about-strip-dot ${item.tone}`} />
                  </div>
                  <h3 className="about-strip-title">{item.title}</h3>
                  <p className="about-strip-body">{item.body}</p>
                </div>
              </Tilt3D>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
