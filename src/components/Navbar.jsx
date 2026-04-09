import { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['About', 'Experience', 'Projects', 'Skills', 'Contact'];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <a href="#hero" className="nav-logo">
        <span className="logo-bracket">{`{`}</span>
        <span className="logo-text">AB</span>
        <span className="logo-bracket">{`}`}</span>
      </a>
      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {links.map((l, i) => (
          <li key={l}>
            <a href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              <span className="link-num">0{i + 1}.</span>{l}
            </a>
          </li>
        ))}
        <li>
          <a href="/resume.pdf" download className="nav-resume-btn">Resume ↓</a>
        </li>
      </ul>
      <button className={`hamburger ${menuOpen ? 'active' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
        <span /><span /><span />
      </button>
    </nav>
  );
}
