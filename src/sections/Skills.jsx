import './Skills.css';

const SKILLS = [
  {
    category: 'Frontend',
    icon: '🎨',
    color: '#61dafb',
    items: ['React.js', 'Vite', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Tailwind CSS', 'Bootstrap', 'Responsive UI'],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    color: '#68a063',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'Firebase', 'Middleware'],
  },
  {
    category: 'Database',
    icon: '🗄️',
    color: '#4db33d',
    items: ['MongoDB', 'Mongoose', 'Firebase Firestore', 'MongoDB Atlas', 'MySQL', 'CRUD Operations'],
  },
  {
    category: 'Data Science & ML',
    icon: '🧠',
    color: '#c084fc',
    items: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'EDA', 'Feature Engineering', 'Jupyter Notebook'],
  },
  {
    category: 'Tools & Deployment',
    icon: '🛠️',
    color: '#ff6b35',
    items: ['Git / GitHub', 'Vercel', 'Netlify', 'Postman', 'VS Code', 'Docker (basics)', 'AWS (basics)'],
  },
  {
    category: 'Currently @ NITI Aayog',
    icon: '🏛️',
    color: '#34d399',
    items: ['Frontier Tech Research', 'Emerging Technologies', 'Digital Infrastructure', 'Innovation Policy', 'Tech Hub Analysis', 'Gov. Digital Systems'],
  },
];

const MARQUEE_TECHS = [
  'React', 'Node.js', 'Express', 'MongoDB', 'Firebase', 'Python', 'Pandas',
  'Scikit-learn', 'Tailwind', 'Vite', 'JWT', 'REST API', 'Vercel', 'Git', 'NITI Aayog',
];

export default function Skills() {
  return (
    <section id="skills" className="skills section-pad">
      <div className="skills-inner">
        <p className="section-label">03. Skills</p>
        <h2 className="section-title">What I <em>Work With</em></h2>

        <div className="marquee-wrap">
          <div className="marquee-track">
            {[...MARQUEE_TECHS, ...MARQUEE_TECHS].map((t, i) => (
              <span key={i} className="marquee-item">
                {t} <span className="marquee-sep">·</span>
              </span>
            ))}
          </div>
        </div>

        <div className="skills-grid">
          {SKILLS.map((cat) => (
            <div key={cat.category} className="skill-card">
              <div className="skill-card-header">
                <span className="skill-icon">{cat.icon}</span>
                <h3 className="skill-cat" style={{ color: cat.color }}>{cat.category}</h3>
              </div>
              <ul className="skill-list">
                {cat.items.map((item) => (
                  <li key={item} className="skill-item">
                    <span className="skill-dot" style={{ background: cat.color }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
