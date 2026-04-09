import './About.css';

export default function About() {
  return (
    <section id="about" className="about section-pad">
      <div className="about-inner">
        <div className="about-text">
          <p className="section-label">01. About Me</p>
          <h2 className="section-title">Who I <em>Am</em></h2>

          <p>
            I'm <strong>Adarsh Barnwal</strong> — a Full Stack Developer from
            Siwan, Bihar 🇮🇳. I currently work at <strong>NITI Aayog's Frontier Tech Hub</strong>,
            India's premier government innovation lab focused on emerging technologies
            and cutting-edge digital infrastructure.
          </p>
          <p>
            I build real-world products — e-commerce platforms, admin dashboards,
            authentication systems, and educational apps — using the <strong>MERN stack</strong>,
            React, Firebase, and modern tooling. I love turning complex problems into
            clean, scalable digital solutions.
          </p>
          <p>
            Beyond coding, I have a strong background in <strong>Data Science & ML</strong>,
            having built multiple EDA projects and ML models. I believe in product thinking —
            writing code that actually solves problems, not just runs.
          </p>

          <div className="about-stats">
            {[
              { num: '15+', label: 'Projects Built' },
              { num: '2+', label: 'Years Coding' },
              { num: '1', label: 'Gov. Organization' },
            ].map((s) => (
              <div key={s.label} className="stat-card">
                <span className="stat-num">{s.num}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about-card-wrap">
          <div className="about-card">
            <div className="card-header">
              <span className="card-dot red" />
              <span className="card-dot yellow" />
              <span className="card-dot green" />
              <span className="card-filename">adarsh.config.js</span>
            </div>
            <pre className="card-code">{`const developer = {
  name: "Adarsh Barnwal",
  role: "Full Stack Developer",
  currently: {
    org: "NITI Aayog",
    dept: "Frontier Tech Hub",
    focus: "Emerging Tech & Innovation",
  },
  stack: {
    frontend: ["React", "Vite", "Tailwind"],
    backend: ["Node.js", "Express"],
    db: ["MongoDB", "Firebase"],
    tools: ["Git", "Vercel", "Postman"],
  },
  also: ["Data Science", "ML", "Python"],
  openToWork: true,
};`}</pre>
          </div>
          <div className="card-glow" />
        </div>
      </div>
    </section>
  );
}
