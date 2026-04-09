import { useState } from 'react';
import './Projects.css';

const PROJECTS = [
  {
    num: '01',
    title: 'AryanTraders',
    tag: 'Full Stack',
    tagColor: '#ff6b35',
    desc: 'A full-featured grocery e-commerce platform with merchant dashboard, Firebase auth, product CRUD, and order restriction until login. Built for real business use.',
    stack: ['React', 'Firebase', 'Node.js', 'MongoDB', 'CSS'],
    github: 'https://github.com/AdarshBarnwal/Aryan-Traders',
    live: 'https://github.com/AdarshBarnwal/Aryan-Traders',
    highlight: true,
  },
  {
    num: '02',
    title: 'Orbit Classes',
    tag: 'Ed-Tech Platform',
    tagColor: '#c084fc',
    desc: 'An educational platform built with React + Vite. Features course detail pages, student dashboard, and a scalable UI architecture — designed for online learning at scale.',
    stack: ['React', 'Vite', 'JavaScript', 'CSS'],
    github: 'https://github.com/AdarshBarnwal',
    live: '#',
  },
  {
    num: '03',
    title: 'MERN E-Commerce',
    tag: 'Full Stack',
    tagColor: '#34d399',
    desc: 'A complete full-stack e-commerce system with REST APIs, product management, user auth, and deployment-ready architecture using the MERN stack.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT'],
    github: 'https://github.com/AdarshBarnwal',
    live: '#',
  },
  {
    num: '04',
    title: 'Voice Assistant',
    tag: 'AI / JS',
    tagColor: '#60a5fa',
    desc: 'A browser-based voice assistant that responds to voice commands, integrates smart responses and points toward AI-powered assistant concepts using Web Speech API.',
    stack: ['JavaScript', 'Web Speech API', 'HTML', 'CSS'],
    github: 'https://github.com/AdarshBarnwal',
    live: '#',
  },
  {
    num: '05',
    title: 'Diamond Price Predictor',
    tag: 'Machine Learning',
    tagColor: '#f472b6',
    desc: 'ML model to predict diamond prices based on cut, color, clarity and carat weight. Includes full EDA, feature engineering, and model evaluation pipeline.',
    stack: ['Python', 'Pandas', 'Scikit-learn', 'Jupyter', 'Flask'],
    github: 'https://github.com/AdarshBarnwal/DiamondPricePrediction',
    live: '#',
  },
  {
    num: '06',
    title: 'Sensor Fault Detection',
    tag: 'ML / Industrial',
    tagColor: '#fb923c',
    desc: 'Industrial ML project for detecting sensor faults in real-world data pipelines. Showcases end-to-end ML engineering — a rare skill aligned with NITI Aayog\'s tech focus.',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'MongoDB', 'Docker'],
    github: 'https://github.com/AdarshBarnwal/sensor_fault_detection',
    live: '#',
  },
];

export default function Projects() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="projects" className="projects section-pad">
      <div className="projects-inner">
        <div className="section-header">
          <p className="section-label">02. Projects</p>
          <h2 className="section-title">Things I've <em>Built</em></h2>
          <p className="section-sub">Real products. Real problems solved.</p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((p) => (
            <div
              key={p.num}
              className={`project-card ${hovered === p.num ? 'hovered' : ''} ${p.highlight ? 'featured' : ''}`}
              onMouseEnter={() => setHovered(p.num)}
              onMouseLeave={() => setHovered(null)}
            >
              {p.highlight && <div className="featured-label">⭐ Featured</div>}
              <div className="project-top">
                <span className="project-num">{p.num}</span>
                <span className="project-tag" style={{ color: p.tagColor, borderColor: p.tagColor + '40' }}>
                  {p.tag}
                </span>
              </div>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.desc}</p>
              <div className="project-stack">
                {p.stack.map((s) => (
                  <span key={s} className="stack-chip">{s}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={p.github} target="_blank" rel="noreferrer" className="proj-link">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z"/>
                  </svg>
                  Code
                </a>
                {p.live !== '#' && (
                  <a href={p.live} target="_blank" rel="noreferrer" className="proj-link">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="15" height="15">
                      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
                    </svg>
                    Live
                  </a>
                )}
              </div>
              <div className="card-accent-line" style={{ background: p.tagColor }} />
            </div>
          ))}
        </div>

        <div className="projects-footer">
          <a href="https://github.com/AdarshBarnwal" target="_blank" rel="noreferrer" className="see-more-btn">
            See all projects on GitHub →
          </a>
        </div>
      </div>
    </section>
  );
}
