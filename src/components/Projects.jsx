import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Sparkles, TrendingUp, Cpu, X, BarChart } from 'lucide-react';

const PROJECTS = [
  {
    id: 1,
    title: 'Fall Detection System',
    category: 'Machine Learning',
    shortDesc: 'Human fall detection model analyzing accelerometer and gyroscope telemetry datasets.',
    longDesc: 'Engineered a highly precise human fall detection model using the MobiFall dataset, achieving 98% accuracy by ensembling Decision Tree, Random Forest, and XGBoost classifiers. Extracted key frequency and time-domain features from sensor readings, reducing false positives by 15%, and set up real-time alert notifications via Email, Telegram, and WhatsApp.',
    metrics: [
      { label: 'Classification Accuracy', val: '98.0%' },
      { label: 'False Positive Reduction', val: '15%' },
      { label: 'Alert Integration', val: 'Multi-Channel' }
    ],
    tech: ['Python', 'scikit-learn', 'XGBoost', 'Random Forest', 'Pandas', 'NumPy'],
    role: 'Lead ML Developer',
    impact: 'Constructed an ensemble algorithm combining time-domain and frequency-domain features to accurately classify critical events.'
  },
  {
    id: 2,
    title: 'AI Interview Analyzer',
    category: 'Natural Language Processing',
    shortDesc: 'Automated verbal interview transcription, keyword matching, and sentiment scoring dashboard.',
    longDesc: 'Built an analytical tool that transcribes verbal interview audio files into structured text. Performed natural language processing, semantic matching, and sentiment scoring using Python libraries, visualizing candidate responses in a real-time Streamlit dashboard to improve assessment efficiency by 30%.',
    metrics: [
      { label: 'Efficiency Gain', val: '~30%' },
      { label: 'Processing Model', val: 'Speech-to-Text' },
      { label: 'Telemetry Visuals', val: 'Dashboard' }
    ],
    tech: ['Python', 'NLP Libraries', 'Speech-to-Text', 'Sentiment Analysis', 'Flask', 'Streamlit'],
    role: 'AI Developer',
    impact: 'Designed a dashboard displaying textual transcript matching scores and emotional sentiment parameters.'
  },
  {
    id: 3,
    title: 'Traffic Monitoring System',
    category: 'Computer Vision',
    shortDesc: 'Automated real-time vehicle detection, counting, and velocity estimation pipeline using YOLOv5.',
    longDesc: 'Implemented a real-time vehicle detection and counting framework using YOLOv5 on live traffic video feeds. Developed a custom velocity calculation module that estimates speeds based on frame-to-frame displacement vectors and camera calibration parameters, helping identify urban traffic congestion patterns.',
    metrics: [
      { label: 'Object Detector Model', val: 'YOLOv5' },
      { label: 'Input Resolution', val: 'Real-time' },
      { label: 'Speed Analytics', val: 'Displacement' }
    ],
    tech: ['Python', 'YOLOv5', 'OpenCV', 'PyTorch', 'Image Processing', 'Matplotlib'],
    role: 'Computer Vision Developer',
    impact: 'Optimized inference pipelines for low latency, enabling near-real-time velocity estimation in high-density vehicle streams.'
  },
  {
    id: 4,
    title: 'NIFTY Index Historical EDA',
    category: 'Data Engineering & Analysis',
    shortDesc: 'Historical volatility modeling, sector correlation mapping, and investment reporting pipelines.',
    longDesc: 'Conducted in-depth exploratory data analysis (EDA) on historical NIFTY stock market index datasets. Engineered pipelines to clean, normalize, and organize sector assets, identifying historical volatility spikes, seasonal trend lines, and sector correlations to support investment decisions.',
    metrics: [
      { label: 'Data Scope', val: 'Historical' },
      { label: 'Correlations', val: 'Sector-wise' },
      { label: 'Analytics Pipeline', val: 'ETL' }
    ],
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Excel'],
    role: 'Data Analyst',
    impact: 'Produced a comprehensive exploratory analysis detailing sector dependencies and price movement volatility spikes.'
  },
  {
    id: 5,
    title: 'IoT Air Pollution Monitoring',
    category: 'IoT & Systems',
    shortDesc: 'Edge-to-cloud environmental telemetry tracking temperature, humidity, and air quality.',
    longDesc: 'Designed and deployed an end-to-end IoT sensor node using a Raspberry Pi, DHT11 sensors, and GPIO communications. Built a real-time visualization dashboard mapping environmental metrics alongside an automated SMS alert pipeline to notify stakeholders when safety thresholds are breached.',
    metrics: [
      { label: 'Monitoring Efficiency', val: '+40%' },
      { label: 'Sensor Input', val: 'DHT11' },
      { label: 'Communication Protocol', val: 'GPIO' }
    ],
    tech: ['Python', 'Raspberry Pi', 'DHT11 Sensor', 'GPIO', 'SMS Alerts', 'Data Visualization'],
    role: 'IoT Analytics Engineer',
    impact: 'Built localized edge telemetry that alerts stakeholders immediately on safety breaches, boosting monitoring efficiency by 40%.'
  }
];

// 3D Tilt Card Component
function TiltCard({ project, onClick }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Mouse coords relative to card center (-0.5 to 0.5)
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;
    
    // Tilt settings (maximum 12 degrees)
    setTilt({
      x: -mouseY * 12,
      y: mouseX * 12
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div 
      className="project-card-wrapper"
      onClick={() => onClick(project)}
      style={{ cursor: 'pointer' }}
    >
      <div
        ref={cardRef}
        className="project-card glass-panel glass-panel-hover"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${tilt.x !== 0 ? 1.02 : 1})`,
          transition: tilt.x === 0 ? 'transform 0.5s ease' : 'transform 0.1s ease-out',
          transformStyle: 'preserve-3d'
        }}
      >
        {/* Project Header/Image representation */}
        <div className="project-image-container" style={{ transform: 'translateZ(10px)' }}>
          <div className="project-image-overlay" />
          {project.id === 1 || project.id === 4 ? (
            <Sparkles size={56} style={{ color: 'var(--accent-cyan)', opacity: 0.8 }} />
          ) : project.id === 2 || project.id === 3 ? (
            <Cpu size={56} style={{ color: 'var(--accent-purple)', opacity: 0.8 }} />
          ) : (
            <TrendingUp size={56} style={{ color: 'var(--accent-blue)', opacity: 0.8 }} />
          )}

          <div className="project-metrics-overlay">
            <span className="project-metric-tag">{project.metrics[0].val}</span>
          </div>
        </div>

        {/* Project details */}
        <div className="project-body" style={{ transform: 'translateZ(20px)' }}>
          <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
            {project.category}
          </span>
          <h3 className="project-title">{project.title}</h3>
          <p className="project-desc">{project.shortDesc}</p>
          
          <div className="project-tags">
            {project.tech.slice(0, 3).map(t => (
              <span key={t} className="tech-tag">{t}</span>
            ))}
            {project.tech.length > 3 && (
              <span className="tech-tag" style={{ color: 'var(--text-muted)', borderStyle: 'dashed' }}>
                +{project.tech.length - 3} more
              </span>
            )}
          </div>

          <div className="project-footer">
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{project.role}</span>
            <span className="project-link">
              <span>Details</span>
              <ExternalLink size={14} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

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
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="projects" className="section-padding">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Case Studies</span>
          <h2 className="section-title">Projects Showcase</h2>
        </div>

        <motion.div 
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', justifyContent: 'center' }}
        >
          {PROJECTS.map((project) => (
            <motion.div key={project.id} variants={itemVariants}>
              <TiltCard project={project} onClick={setSelectedProject} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Detail Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            className="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              className="lightbox-content"
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="lightbox-header">
                <button className="lightbox-close" onClick={() => setSelectedProject(null)}>
                  <X size={20} />
                </button>
                <div style={{ zIndex: 1, textAlign: 'center' }}>
                  <span className="tech-tag" style={{ marginBottom: '0.5rem', background: 'rgba(6,182,212,0.15)' }}>
                    {selectedProject.category}
                  </span>
                  <h2 style={{ fontSize: '1.8rem', padding: '0 2rem' }}>{selectedProject.title}</h2>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: 'var(--accent-cyan)', marginTop: '0.5rem' }}>
                    {selectedProject.role}
                  </p>
                </div>
              </div>

              <div className="lightbox-body">
                <div className="lightbox-grid">
                  <div>
                    <h3 className="lightbox-section-title">Project Summary</h3>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                      {selectedProject.longDesc}
                    </p>

                    <h3 className="lightbox-section-title">Key Impact</h3>
                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', background: 'rgba(59,130,246,0.05)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(59,130,246,0.1)', color: 'var(--text-primary)' }}>
                      <BarChart size={20} style={{ color: 'var(--accent-blue)', marginTop: '0.1rem', flexShrink: 0 }} />
                      <p style={{ fontSize: '0.9rem' }}>{selectedProject.impact}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="lightbox-section-title">Metrics Highlighted</h3>
                    <div className="lightbox-metrics-list">
                      {selectedProject.metrics.map(m => (
                        <div key={m.label} className="lightbox-metric-card">
                          <span className="lightbox-metric-val">{m.val}</span>
                          <span className="lightbox-metric-lbl">{m.label}</span>
                        </div>
                      ))}
                    </div>

                    <h3 className="lightbox-section-title" style={{ marginTop: '1.5rem' }}>Tech Stack</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {selectedProject.tech.map(t => (
                        <span key={t} className="tech-tag">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
