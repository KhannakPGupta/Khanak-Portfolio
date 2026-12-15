import {
  Briefcase,
  Trophy,
  Award,
  Building2,
  Brain,
  Sparkles,
  Users,
  TrendingUp,
} from 'lucide-react';
import Tilt3D from './Tilt3D';
import './Experience.css';

const EXPERIENCES = [
  {
    id: 1,
    type: 'corporate',
    title: 'Corporate Member',
    organization: "SRM Placfv's · Official Student Placement Team",
    date: 'Oct 2026 – Present',
    description: [
      'Facilitate corporate relations, recruiter outreach, and campus placement drive coordination under the SRMIST Career Center.',
      'Bridge communication between visiting industry recruiters and student candidates during recruitment cycles.',
    ],
    icon: <Building2 size={18} />,
  },
  {
    id: 2,
    type: 'research',
    title: 'Undergraduate Researcher (UROP)',
    organization: 'Dept. of Computational Intelligence, SRMIST',
    date: 'Sep 2026 – Present',
    description: [
      'Designing a secure, privacy-preserving, on-device AI & Federated Learning health companion under Dr. Vinston Raja R.',
      'Focused on real-time stress monitoring and early health warnings during heat waves, floods, and high-AQI events.',
    ],
    icon: <Brain size={18} />,
  },
  {
    id: 3,
    type: 'lead',
    title: 'AI/ML Lead',
    promotion: 'Promoted from AI/ML Member (Apr 2026 – Aug 2026)',
    organization: 'SRM Insider Community',
    date: 'Aug 2026 – Present',
    description: [
      "Lead the community's applied ML projects, directing end-to-end model building and evaluation across shared datasets.",
      'Organize regular AI/ML skill-building sessions and technical workshops to strengthen applied machine learning fundamentals.',
    ],
    icon: <Sparkles size={18} />,
  },
  {
    id: 4,
    type: 'community',
    title: 'Member',
    organization: 'Rewriting The Code (RTC)',
    date: 'Jul 2026 – Present',
    description: [
      'Selected for a premier global community of early-career women in technology.',
      'Take part in technical workshops, mentorship programs, and industry networking events.',
    ],
    icon: <Users size={18} />,
  },
  {
    id: 5,
    type: 'work',
    title: 'AI/ML Trainee & Volunteer',
    organization: 'Team Envision · SRMIST',
    date: 'Sep 2025 – Present',
    description: [
      "Build and train machine learning models supporting the team's ongoing applied AI/ML projects.",
      'Collaborate in structured AI/ML training sessions to develop production-ready modeling workflows.',
    ],
    icon: <Briefcase size={18} />,
  },
  {
    id: 6,
    type: 'work',
    title: 'Market Research Analyst',
    organization: 'Finlatics',
    date: 'Mar 2026 – May 2026',
    description: [
      'Analyzed startup case studies to define target markets, evaluate competitive landscapes, and model user demographics.',
      'Assessed market sizing and customer acquisition strategies to deliver data-backed insights for early-stage companies.',
    ],
    icon: <Briefcase size={18} />,
  },
  {
    id: 7,
    type: 'award',
    title: 'Best Project & Best Team Lead',
    organization: 'AI/ML Domain & Club Competitions',
    date: 'Aug 2025 – Present',
    description: [
      "Won 'Best Project' for The Last CEO; individually awarded 'Best Team Lead' and '2nd Best Performer' across 30+ participants.",
      'Maintained Rank #1 across all competition phases in the AI/ML domain.',
    ],
    icon: <Trophy size={18} />,
  },
  {
    id: 8,
    type: 'leadership',
    title: 'Head, Shri Paryavaran (Environment) Club',
    organization: 'The Shriram Millennium School, Faridabad',
    date: 'Mar 2022 – Mar 2024',
    description: [
      'Elected Head for two consecutive years; youngest speaker at an ICSE panel on sustainability in schools.',
      "Partnered with Saahas NGO to install the city's first campus e-waste bin and built a recycled butterfly garden with Swechha Organization.",
    ],
    icon: <Award size={18} />,
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section experience-section">
      <div className="section-header reveal-on-scroll">
        <div>
          <span className="section-kicker">05 / Trajectory</span>
          <h2 className="section-heading">Experience &amp; Leadership</h2>
        </div>
        <p className="section-subtitle">
          Applied AI leadership, academic research, corporate placement coordination, and campus initiatives.
        </p>
      </div>

      <div className="exp-timeline">
        <div className="exp-rail" aria-hidden="true" />
        {EXPERIENCES.map((exp, idx) => (
          <div
            key={exp.id}
            className={`exp-item reveal-on-scroll ${idx % 2 === 0 ? 'left' : 'right'}`}
          >
            <div className={`exp-node ${exp.promotion ? 'promoted' : ''}`}>
              {exp.icon}
            </div>

            <Tilt3D
              maxTilt={4}
              className={`slab exp-card ${exp.promotion ? 'featured-promo' : ''}`}
            >
              <div className="exp-card-top">
                <span className="exp-date">{exp.date}</span>
              </div>
              <h3 className="exp-title">{exp.title}</h3>
              <h4 className="exp-org">{exp.organization}</h4>

              {exp.promotion && (
                <div className="exp-promotion-pill">
                  <TrendingUp size={14} />
                  <span>{exp.promotion}</span>
                </div>
              )}

              <ul className="exp-bullets">
                {exp.description.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            </Tilt3D>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
