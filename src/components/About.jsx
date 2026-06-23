import { motion } from 'framer-motion';
import { Eye, Brain, Radio, ShieldAlert, Award, Activity } from 'lucide-react';

const DOMAINS = [
  {
    icon: <Eye size={24} />,
    title: 'Computer Vision',
    desc: 'Implementing real-time object tracking, vehicle detection, speed calculation, and multi-class classification using YOLOv5 and OpenCV.'
  },
  {
    icon: <Brain size={24} />,
    title: 'Machine Learning',
    desc: 'Designing high-accuracy predictive models, data pre-processing pipelines, and ensemble algorithms (XGBoost, Random Forest).'
  },
  {
    icon: <Radio size={24} />,
    title: 'IoT & Edge Systems',
    desc: 'Integrating Raspberry Pi, GPIO microcontrollers, and DHT11 sensors for continuous real-time environment telemetry and analytics.'
  },
  {
    icon: <ShieldAlert size={24} />,
    title: 'Defense Systems Analysis',
    desc: 'Processed complex sensors and test datasets during industrial training at DRDL (DRDO), supporting critical reporting protocols.'
  }
];

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="about" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Profile Overview</span>
          <h2 className="section-title">Academic & Technical Background</h2>
        </div>

        <div className="about-grid">
          {/* Left bio details */}
          <motion.div 
            className="about-bio"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-20%' }}
            transition={{ duration: 0.8 }}
          >
            <p className="about-highlight">
              B.Tech student in Computer Science (Data Science) with hands-on experience building end-to-end Machine Learning, Deep Learning, and IoT applications.
            </p>
            <p>
              I leverage data science methodologies to solve practical, real-world problems. My experience includes completing a 6-month industrial traineeship at the <strong>Defence Research and Development Laboratory (DRDL), DRDO</strong> in Hyderabad, where I collaborated with engineering teams to clean and analyze test datasets.
            </p>
            <p>
              I specialize in designing models with verified high accuracies (98%+), optimizing computer vision pipelines, and integrating physical edge hardware with cloud visualization tools.
            </p>

            <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Award size={20} style={{ color: 'var(--accent-purple)' }} />
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>DRDL, DRDO</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Industrial Training</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Activity size={20} style={{ color: 'var(--accent-cyan)' }} />
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>98% Accuracy</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Fall Detection System</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right domains cards list */}
          <motion.div 
            className="about-cards-container"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-20%' }}
          >
            {DOMAINS.map((domain, index) => (
              <motion.div
                key={domain.title}
                className="about-card glass-panel glass-panel-hover"
                variants={itemVariants}
                style={{
                  borderLeft: index === 3 ? '2px solid var(--accent-purple)' : undefined
                }}
              >
                <div className="about-card-icon" style={{
                  background: index === 3 ? 'rgba(168, 85, 247, 0.1)' : undefined,
                  borderColor: index === 3 ? 'rgba(168, 85, 247, 0.2)' : undefined,
                  color: index === 3 ? 'var(--accent-purple)' : undefined
                }}>
                  {domain.icon}
                </div>
                <h3 className="about-card-title">{domain.title}</h3>
                <p className="about-card-desc">{domain.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
