import { motion } from 'framer-motion';
import { Award, BadgeCheck, FileCheck } from 'lucide-react';

const CERTS = [
  {
    title: 'AI-First Software Engineering',
    issuer: 'Infosys Springboard',
    date: 'Verified',
    icon: <BadgeCheck size={24} />,
    color: 'var(--accent-cyan)'
  },
  {
    title: 'OpenAI Generative Pre-trained for Developers',
    issuer: 'Infosys Springboard',
    date: 'Verified',
    icon: <Award size={24} />,
    color: 'var(--accent-purple)'
  },
  {
    title: 'Industrial Training Certificate',
    issuer: 'DRDL, DRDO (Defense Lab)',
    date: 'Jan 2024 - Jul 2024',
    icon: <Award size={24} />,
    color: 'var(--accent-pink)'
  },
  {
    title: 'Prompt Engineering & GPT Models',
    issuer: 'Infosys Springboard',
    date: 'Verified',
    icon: <FileCheck size={24} />,
    color: 'var(--accent-blue)'
  }
];

export default function Certifications() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="certifications" className="section-padding" style={{ background: 'rgba(11, 15, 25, 0.3)', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Credentials</span>
          <h2 className="section-title">Certifications & Awards</h2>
        </div>

        <motion.div 
          className="certs-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
        >
          {CERTS.map((cert) => (
            <motion.div
              key={cert.title}
              className="cert-card glass-panel glass-panel-hover"
              variants={itemVariants}
              style={{
                borderTop: `2px solid ${cert.color}`
              }}
            >
              <div 
                style={{ 
                  color: cert.color, 
                  background: 'rgba(255, 255, 255, 0.02)', 
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  width: '44px',
                  height: '44px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {cert.icon}
              </div>
              <h3 className="cert-title">{cert.title}</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', width: '100%' }}>
                <span className="cert-issuer">{cert.issuer}</span>
                <span className="cert-date">{cert.date}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
