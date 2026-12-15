import { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import './Companion.css';

const SECTION_NOTES = {
  hero: "Hey, I'm Khanak! Thanks for stopping by — tap me anytime to say hi.",
  about: 'Originally from Faridabad, now calling Chennai home while studying at SRM.',
  skills: 'I love learning new things fast — whether it’s a new tool or a new language!',
  projects: 'I care most about building things that are genuinely useful in everyday life.',
  research: 'I want the things I build to help people stay safe, healthy, and supported.',
  experience: 'Leading communities, mentoring peers, and connecting people is my favorite part of campus life.',
  education: 'From Faridabad school days to Chennai — curiosity has been the common thread.',
  contact: 'Always happy to chat — whether it’s a new idea, a role, or just saying hello!',
};

const PERSONAL_NOTES = [
  'I love languages — I speak English, Hindi, German, and Spanish!',
  'Back in school, I led the Environment Club and helped build a butterfly garden out of recycled materials.',
  'I was once the youngest speaker on a school sustainability panel — I still love public speaking.',
  'Helping install our city’s first campus e-waste bin with Saahas NGO is still one of my proudest memories.',
  'I enjoy bringing people together — hosting workshops and seeing a team click never gets old.',
  'Being part of Rewriting The Code connects me with inspiring women in tech around the world.',
  'At SRM Placfv’s, I get to talk with people from all kinds of companies and hear their journeys.',
  'I believe technology should feel warm, clear, and built around real people.',
  'Always happiest when I’m learning something new, solving a tricky puzzle, or collaborating with kind people.',
  'Feel free to reach out anytime — I’d love to connect!',
];

const Companion = ({ visible, onToggleVisible }) => {
  const [activeSection, setActiveSection] = useState('hero');
  const [noteText, setNoteText] = useState(SECTION_NOTES.hero);
  const [noteIndex, setNoteIndex] = useState(0);
  const [bubbleVisible, setBubbleVisible] = useState(true);
  const hideTimerRef = useRef(null);
  const hoveredRef = useRef(false);

  const scheduleBubbleHide = useCallback(() => {
    clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      if (!hoveredRef.current) {
        setBubbleVisible(false);
      }
    }, 5600);
  }, []);

  const showNote = useCallback(
    (text) => {
      if (text) setNoteText(text);
      setBubbleVisible(true);
      scheduleBubbleHide();
    },
    [scheduleBubbleHide]
  );

  useEffect(() => {
    if (!visible) return undefined;
    scheduleBubbleHide();
    return () => clearTimeout(hideTimerRef.current);
  }, [visible, scheduleBubbleHide]);

  useEffect(() => {
    if (!visible) return undefined;
    let lastId = 'hero';

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (
            entry.isIntersecting &&
            SECTION_NOTES[entry.target.id] &&
            entry.target.id !== lastId
          ) {
            const id = entry.target.id;
            lastId = id;
            setActiveSection(id);
            showNote(SECTION_NOTES[id]);
          }
        });
      },
      { threshold: 0.35 }
    );

    document.querySelectorAll('section[id]').forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [visible, showNote]);

  if (!visible) {
    return (
      <button
        type="button"
        className="companion-restore-pill"
        onClick={() => onToggleVisible(true)}
        aria-label="Show Mini-Khanak"
      >
        <img
          src="/companion-figurine.jpg"
          alt=""
          className="restore-thumb"
          aria-hidden="true"
        />
        <span>Say hi</span>
      </button>
    );
  }

  const handleNextNote = () => {
    const sectionLine = SECTION_NOTES[activeSection];
    const pool = sectionLine ? [...PERSONAL_NOTES, sectionLine] : PERSONAL_NOTES;
    const nextIdx = (noteIndex + 1) % pool.length;
    setNoteIndex(nextIdx);
    showNote(pool[nextIdx]);
  };

  return (
    <aside
      className="companion-dock"
      aria-label="Mini-Khanak mascot"
      onMouseEnter={() => {
        hoveredRef.current = true;
        clearTimeout(hideTimerRef.current);
        setBubbleVisible(true);
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
        scheduleBubbleHide();
      }}
    >
      {/* Natural conversational speech bubble beside Mini-Khanak's face, auto-fading so it never crowds content */}
      <div
        className={`companion-bubble ${bubbleVisible ? 'open' : 'closed'}`}
        onClick={handleNextNote}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') handleNextNote();
        }}
        title="Click to hear more about me"
      >
        <button
          type="button"
          className="bubble-close-btn"
          onClick={(e) => {
            e.stopPropagation();
            setBubbleVisible(false);
          }}
          aria-label="Close message"
        >
          <X size={11} />
        </button>
        <p className="companion-note">{noteText}</p>
        <span className="companion-more-hint">click to chat →</span>
      </div>

      {/* Large Sculptural Mascot Figurine */}
      <div className="mascot-wrap">
        <button
          type="button"
          className="mascot-hide-btn"
          onClick={() => onToggleVisible(false)}
          title="Hide Mini-Khanak"
          aria-label="Hide Mini-Khanak"
        >
          <X size={12} />
        </button>

        <button
          type="button"
          className="companion-actor"
          onClick={handleNextNote}
          title="Click Mini-Khanak to get to know me"
          aria-label="Click Mini-Khanak to get to know me"
        >
          <img
            src="/companion-figurine.jpg"
            alt="Mini Khanak Mascot"
            className="companion-img"
          />
        </button>
      </div>
    </aside>
  );
};

export default Companion;
