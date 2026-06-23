import { motion } from 'framer-motion';
import { Terminal, ArrowRight, Database, BrainCircuit } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const badgeVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  const handleCTA = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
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
    <section id="hero" className="hero-section">
      <div className="container">
        <motion.div
          className="hero-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Main content column */}
          <div className="hero-content">
            <motion.div className="hero-badge" variants={badgeVariants}>
              <Terminal size={14} />
              <span>Machine Learning and Data Science Student</span>
            </motion.div>

            <motion.h1 className="hero-title" variants={itemVariants}>
              Architecting <span className="gradient-text">Intelligence</span>,<br />
              Deploying <span className="gradient-text">Accuracy</span>.
            </motion.h1>

            <motion.p className="hero-subtitle" variants={itemVariants}>
              Hi, I'm <strong style={{ color: 'var(--text-primary)' }}>DANAM LAXMIKANTH</strong>. 
              I design and build end-to-end AI/ML and IoT solutions with high accuracy (98%+) using Python, TensorFlow, OpenCV, and scikit-learn.
            </motion.p>

            {/* CTAs */}
            <motion.div className="hero-actions" variants={itemVariants} style={{ flexWrap: 'wrap', gap: '1rem' }}>
              <a 
                href="#projects" 
                className="btn-premium"
                onClick={(e) => handleCTA(e, 'projects')}
              >
                <span>View Projects</span>
                <ArrowRight size={16} />
              </a>
              <a 
                href="/Laxmikanth_Resume.pdf" 
                target="_blank"
                rel="noopener noreferrer"
                className="btn-premium btn-secondary"
              >
                <span>View Resume</span>
              </a>
            </motion.div>

            {/* Key stats */}
            <motion.div className="hero-stats" variants={itemVariants}>
              <div className="stat-item">
                <span className="stat-val">98%</span>
                <span className="stat-lbl">Model Accuracy</span>
              </div>
              <div style={{ width: '1px', background: 'var(--border-light)' }} />
              <div className="stat-item">
                <span className="stat-val">5</span>
                <span className="stat-lbl">Core Projects</span>
              </div>
              <div style={{ width: '1px', background: 'var(--border-light)' }} />
              <div className="stat-item">
                <span className="stat-val">DRDL</span>
                <span className="stat-lbl">DRDO Training</span>
              </div>
            </motion.div>
          </div>

          {/* Decorative floating components */}
          <motion.div 
            className="hero-visual"
            variants={itemVariants}
            style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          >
            {/* Outer glowing background ring */}
            <div 
              style={{
                width: '320px',
                height: '320px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, transparent 70%)',
                position: 'absolute',
                zIndex: -1
              }}
            />
            {/* Profile Photo circular container */}
            <motion.div
              style={{
                width: '280px',
                height: '280px',
                borderRadius: '50%',
                border: '3px solid var(--accent-cyan)',
                boxShadow: 'var(--glow-shadow-cyan), inset 0 0 20px rgba(6, 182, 212, 0.4)',
                overflow: 'hidden',
                position: 'relative',
                zIndex: 1,
                background: 'var(--bg-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            >
              <img 
                src="/profile.jpg" 
                alt="DANAM LAXMIKANTH" 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover',
                  filter: 'brightness(1.05) contrast(1.02)'
                }} 
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </motion.div>

            {/* Interactive abstract cards stack */}
            <motion.div 
              className="glass-panel"
              style={{
                width: '230px',
                padding: '0.85rem 1.25rem',
                borderWidth: '1px',
                borderStyle: 'solid',
                borderColor: 'var(--glass-border)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.35rem',
                boxShadow: 'var(--glow-shadow-blue)',
                zIndex: 5,
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                textAlign: 'left'
              }}
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.2
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <BrainCircuit size={20} style={{ color: 'var(--accent-purple)' }} />
                <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>DRDL, DRDO</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Industrial Trainee</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Systems Analysis</span>
              </div>
            </motion.div>

            <motion.div 
              className="glass-panel"
              style={{
                width: '200px',
                padding: '0.85rem 1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                position: 'absolute',
                bottom: '-20px',
                left: '-20px',
                zIndex: 5
              }}
              animate={{
                y: [0, 8, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.8
              }}
            >
              <Database size={20} style={{ color: 'var(--accent-blue)' }} />
              <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Model Accuracy</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>98% Verified</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
