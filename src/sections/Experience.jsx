import './Experience.css';

const EXPERIENCES = [
  {
    role: 'Frontier Tech Hub Intern / Researcher',
    org: 'NITI Aayog',
    orgFull: 'National Institution for Transforming India',
    period: '2024 — Present',
    location: 'New Delhi, India 🇮🇳',
    type: 'Government',
    typeColor: '#34d399',
    points: [
      'Working at India\'s apex public policy think tank under the Frontier Tech Hub initiative',
      'Contributing to research and analysis on emerging technologies including AI, blockchain, and digital infrastructure',
      'Evaluating industrial and tech ecosystem data to support policy-level innovation decisions',
      'Bridging the gap between cutting-edge technology and government policy through data-driven insights',
    ],
    badge: 'Gov. of India',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="experience section-pad">
      <div className="exp-inner">
        <p className="section-label">04. Experience</p>
        <h2 className="section-title">Where I've <em>Worked</em></h2>

        <div className="exp-list">
          {EXPERIENCES.map((e, i) => (
            <div key={i} className="exp-card">
              <div className="exp-left">
                <div className="exp-org-badge">
                  <div className="org-logo">
                    <span>NA</span>
                  </div>
                  <div>
                    <div className="exp-org">{e.org}</div>
                    <div className="exp-org-full">{e.orgFull}</div>
                  </div>
                </div>
                <div className="exp-meta">
                  <span className="exp-period">{e.period}</span>
                  <span className="exp-location">{e.location}</span>
                  <span className="exp-type" style={{ color: e.typeColor, borderColor: e.typeColor + '40' }}>
                    {e.type}
                  </span>
                </div>
                <div className="gov-badge">
                  <span>🇮🇳</span>
                  {e.badge}
                </div>
              </div>

              <div className="exp-right">
                <h3 className="exp-role">{e.role}</h3>
                <ul className="exp-points">
                  {e.points.map((pt, j) => (
                    <li key={j}>
                      <span className="point-arrow">▸</span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Education strip */}
        <div className="edu-strip">
          <div className="edu-item">
            <span className="edu-icon">🎓</span>
            <div>
              <div className="edu-title">Data Science Master Certification</div>
              <div className="edu-sub">iNeuron.ai · Full Stack Data Science Program</div>
            </div>
          </div>
          <div className="edu-divider" />
          <div className="edu-item">
            <span className="edu-icon">📍</span>
            <div>
              <div className="edu-title">Siwan, Bihar → New Delhi</div>
              <div className="edu-sub">Working at NITI Aayog · Frontier Tech Hub</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
