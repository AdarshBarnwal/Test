import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-logo">
          <span style={{ color: 'var(--accent1)' }}>{`{`}</span>
          AB
          <span style={{ color: 'var(--accent1)' }}>{`}`}</span>
        </p>
        <p className="footer-copy">
          Designed & Built by <span>Adarsh Barnwal</span> · {new Date().getFullYear()}
        </p>
        <p className="footer-niti">
          Currently @ <span>NITI Aayog — Frontier Tech Hub</span> 🏛️
        </p>
        <p className="footer-stack">
          Built with <span>Vite</span> + <span>React</span> + <span>Pure CSS</span>
        </p>
      </div>
    </footer>
  );
}
