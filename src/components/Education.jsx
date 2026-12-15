import { GraduationCap, MapPin, Calendar, Award, BadgeCheck } from 'lucide-react';
import Tilt3D from './Tilt3D';
import './Education.css';

const CERTIFICATIONS = [
  {
    title: 'Machine Learning Specialization',
    issuer: 'DeepLearning.AI & Stanford University (Coursera)',
    tag: 'AI / ML',
  },
  {
    title: 'Market Research Analyst Certification',
    issuer: 'Finlatics · Applied Startup & Market Analytics',
    tag: 'ANALYTICS',
  },
];

const Education = () => {
  return (
    <section id="education" className="section education-section">
      <div className="section-header reveal-on-scroll">
        <div>
          <span className="section-kicker">06 / Academic Foundation</span>
          <h2 className="section-heading">Education &amp; Credentials</h2>
        </div>
        <p className="section-subtitle">
          Strong computer science fundamentals backed by specialized machine learning coursework.
        </p>
      </div>

      <div className="edu-stack">
        {/* PRIMARY DEGREE SLAB */}
        <Tilt3D maxTilt={4} className="slab edu-primary-slab reveal-on-scroll">
          <div className="edu-left">
            <div className="edu-icon-box">
              <GraduationCap size={26} />
            </div>
            <div className="edu-copy">
              <h3 className="edu-degree">
                B.Tech, Computer Science &amp; Engineering
              </h3>
              <h4 className="edu-school">
                SRM Institute of Science and Technology, Kattankulathur
              </h4>
              <div className="edu-meta-list">
                <span>
                  <Calendar size={15} /> Aug 2025 – May 2029
                </span>
                <span>
                  <MapPin size={15} /> Chennai, Tamil Nadu
                </span>
              </div>
            </div>
          </div>

          <div className="edu-cgpa-box">
            <Award size={20} className="cgpa-icon" />
            <div>
              <span className="mono-label cgpa-label">Current CGPA</span>
              <div className="cgpa-value">9.88</div>
            </div>
          </div>
        </Tilt3D>

        {/* SECONDARY EDUCATION + CERTIFICATIONS */}
        <div className="edu-secondary-grid">
          <Tilt3D maxTilt={5} className="slab edu-mini-slab reveal-on-scroll">
            <span className="mono-label edu-mini-kicker">Higher Secondary</span>
            <h4 className="edu-mini-title">The Shriram Millennium School</h4>
            <p className="edu-mini-sub">Computer Science · Faridabad, Haryana</p>
            <div className="edu-mini-foot">
              <span>Apr 2015 – Mar 2025</span>
              <span className="emerald">Environment Club Head</span>
            </div>
          </Tilt3D>

          {CERTIFICATIONS.map((cert) => (
            <Tilt3D key={cert.title} maxTilt={5} className="slab edu-mini-slab reveal-on-scroll">
              <div className="cert-top">
                <span className="mono-label edu-mini-kicker">
                  <BadgeCheck size={14} /> Certification
                </span>
                <span className="cert-tag">{cert.tag}</span>
              </div>
              <h4 className="edu-mini-title">{cert.title}</h4>
              <p className="edu-mini-sub">{cert.issuer}</p>
            </Tilt3D>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
