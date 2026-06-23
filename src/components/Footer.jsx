import { Cpu } from 'lucide-react';

export default function Footer() {
  const handleNavClick = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 70;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-links">
          <a href="#hero" className="footer-link" onClick={(e) => handleNavClick(e, 'hero')}>Home</a>
          <a href="#about" className="footer-link" onClick={(e) => handleNavClick(e, 'about')}>About</a>
          <a href="#projects" className="footer-link" onClick={(e) => handleNavClick(e, 'projects')}>Projects</a>
          <a href="#skills" className="footer-link" onClick={(e) => handleNavClick(e, 'skills')}>Skills</a>
          <a href="#experience" className="footer-link" onClick={(e) => handleNavClick(e, 'experience')}>Experience</a>
          <a href="#contact" className="footer-link" onClick={(e) => handleNavClick(e, 'contact')}>Contact</a>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.6 }}>
            <Cpu size={16} style={{ color: 'var(--accent-cyan)' }} />
            <span style={{ fontSize: '0.9rem', fontWeight: 600, fontFamily: 'var(--font-display)' }}>
              Danam<span style={{ color: 'var(--accent-cyan)' }}>.L</span>
            </span>
          </div>
          <p className="footer-text">
            © {new Date().getFullYear()} Danam Laxmikanth. All rights reserved.
          </p>
          <p className="footer-text" style={{ fontSize: '0.75rem', opacity: 0.5, marginTop: '-0.25rem' }}>
            Built with React, Three.js & Framer Motion. 60fps GPU Accelerated.
          </p>
        </div>
      </div>
    </footer>
  );
}
