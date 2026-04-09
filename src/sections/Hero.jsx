import { useEffect, useRef } from 'react';
import './Hero.css';

const ROLES = [
  'Full Stack Developer',
  'MERN Stack Engineer',
  'React & Firebase Dev',
  'Product Builder',
];

export default function Hero() {
  const roleRef = useRef(null);
  const roleIdx = useRef(0);
  const charIdx = useRef(0);
  const deleting = useRef(false);

  useEffect(() => {
    let timer;
    function type() {
      const role = ROLES[roleIdx.current];
      if (!deleting.current) {
        charIdx.current++;
        if (roleRef.current) roleRef.current.textContent = role.slice(0, charIdx.current);
        if (charIdx.current === role.length) {
          deleting.current = true;
          timer = setTimeout(type, 1800);
          return;
        }
      } else {
        charIdx.current--;
        if (roleRef.current) roleRef.current.textContent = role.slice(0, charIdx.current);
        if (charIdx.current === 0) {
          deleting.current = false;
          roleIdx.current = (roleIdx.current + 1) % ROLES.length;
          timer = setTimeout(type, 400);
          return;
        }
      }
      timer = setTimeout(type, deleting.current ? 55 : 85);
    }
    timer = setTimeout(type, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="hero" className="hero">
      <div className="hero-grid-bg" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="grid-line" style={{ '--i': i }} />
        ))}
      </div>

      <div className="hero-content">
        {/* NITI Aayog Badge */}
        <div className="niti-badge">
          <span className="niti-dot" />
          Currently @ NITI Aayog — Frontier Tech Hub
        </div>

        <p className="hero-greeting">
          <span className="greeting-line" />
          Hi, I'm
        </p>
        <h1 className="hero-name">
          Adarsh<br />
          <span className="name-last">Barnwal<span className="name-dot">.</span></span>
        </h1>
        <h2 className="hero-role">
          <span className="role-text" ref={roleRef} />
          <span className="cursor-blink">|</span>
        </h2>
        <p className="hero-bio">
          Building <em>scalable web apps</em>, e-commerce systems & dashboards
          with MERN, React & Firebase. Currently working at{' '}
          <em>NITI Aayog's Frontier Tech Hub</em> — India's premier innovation lab.
        </p>

        <div className="hero-cta">
          <a href="#projects" className="btn-primary">
            <span>View Projects</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a href="/resume.pdf" download className="btn-ghost">
            Resume ↓
          </a>
        </div>

        <div className="hero-socials">
          {[
            { label: 'GitHub', href: 'https://github.com/AdarshBarnwal', short: 'GH' },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/adarsh-barnwal-13a9a7111/', short: 'LI' },
            { label: 'Email', href: 'mailto:adrashmk122@gmail.com', short: '✉' },
          ].map((s) => (
            <a key={s.label} href={s.href} target={s.label !== 'Email' ? '_blank' : undefined} rel="noreferrer" className="social-link">
              <span className="social-icon">{s.short}</span>
              <span>{s.label}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <div className="orbit-ring ring1"><div className="orbit-dot" /></div>
        <div className="orbit-ring ring2"><div className="orbit-dot" /></div>
        <div className="hero-avatar"><span>AB</span></div>
        <div className="floating-badge badge1">React</div>
        <div className="floating-badge badge2">Node.js</div>
        <div className="floating-badge badge3">Firebase</div>
        <div className="floating-badge badge4">MongoDB</div>
      </div>

      <div className="scroll-hint">
        <span>scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
