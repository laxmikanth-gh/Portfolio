import { useState, useEffect } from 'react';
import { Accessibility } from 'lucide-react';
import './App.css';

// Components
import CanvasBackground from './components/CanvasBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [reducedMotion, setReducedMotion] = useState(false);

  // Detect system prefers-reduced-motion settings
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handleChange = (e) => {
      setReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <>
      {/* 3D WebGL Background Canvas */}
      <CanvasBackground reducedMotion={reducedMotion} />

      {/* Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main style={{ position: 'relative', zIndex: 10 }}>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Timeline />
        <Certifications />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Accessibility Control (Floating Button) */}
      <button
        onClick={() => setReducedMotion(!reducedMotion)}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          zIndex: 9999,
          background: 'var(--glass-bg)',
          backdropFilter: 'var(--glass-blur)',
          border: reducedMotion ? '1.5px solid var(--accent-purple)' : '1px solid var(--glass-border)',
          color: reducedMotion ? 'var(--accent-purple)' : 'var(--text-secondary)',
          borderRadius: '50px',
          padding: '0.6rem 1.2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          cursor: 'pointer',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          fontWeight: 600,
          boxShadow: reducedMotion ? 'var(--glow-shadow-purple)' : '0 4px 10px rgba(0,0,0,0.3)',
          transition: 'all 0.3s ease'
        }}
        title={reducedMotion ? "Enable 3D background animations" : "Disable 3D background animations"}
      >
        <Accessibility size={16} />
        <span>{reducedMotion ? "Enable 3D Animations" : "Reduce Motion"}</span>
      </button>
    </>
  );
}

export default App;
