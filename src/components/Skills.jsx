import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Brain, Cpu, Cloud, ChevronDown, Award } from 'lucide-react';
import Skills3D from './Skills3D';

const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Languages & BI',
    icon: <Code size={20} />,
    description: 'Core query languages, programming languages, and business intelligence reporting tools.',
    skills: [
      { name: 'Python', pct: 95 },
      { name: 'SQL', pct: 88 },
      { name: 'Power BI', pct: 85 },
      { name: 'Excel (Pivot Tables, VLOOKUP, Power Query)', pct: 90 }
    ]
  },
  {
    id: 'ml_dl',
    title: 'ML / DL Libraries',
    icon: <Brain size={20} />,
    description: 'Algorithms and neural network libraries for predictive modeling and classification.',
    skills: [
      { name: 'scikit-learn', pct: 92 },
      { name: 'TensorFlow', pct: 80 },
      { name: 'XGBoost & Random Forest', pct: 90 },
      { name: 'NLP & Computer Vision', pct: 85 }
    ]
  },
  {
    id: 'libraries',
    title: 'Libraries & Visualization',
    icon: <Cpu size={20} />,
    description: 'Data manipulation libraries and python-based application deployment packages.',
    skills: [
      { name: 'Pandas & NumPy', pct: 95 },
      { name: 'Matplotlib & Seaborn', pct: 90 },
      { name: 'Flask & Streamlit', pct: 80 }
    ]
  },
  {
    id: 'tools_core',
    title: 'Tools & Core Concepts',
    icon: <Cloud size={20} />,
    description: 'Version control systems, developmental environments, and core data science workflows.',
    skills: [
      { name: 'Git & GitHub', pct: 85 },
      { name: 'Jupyter Notebook & VS Code', pct: 90 },
      { name: 'EDA & Feature Engineering', pct: 92 },
      { name: 'ETL Pipelines & Predictive Modelling', pct: 88 }
    ]
  }
];

export default function Skills() {
  const [expandedCat, setExpandedCat] = useState('languages');

  const toggleCategory = (id) => {
    setExpandedCat(expandedCat === id ? null : id);
  };

  return (
    <section id="skills" className="section-padding">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Technical Ecosystem</span>
          <h2 className="section-title">Skills & Knowledge Graph</h2>
        </div>

        <div className="skills-grid">
          {/* Left panel: 3D Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.8 }}
            style={{ width: '100%' }}
          >
            <Skills3D />
          </motion.div>

          {/* Right panel: Expandable categories */}
          <div className="skills-list">
            {SKILL_CATEGORIES.map((cat) => {
              const isOpen = expandedCat === cat.id;

              return (
                <div key={cat.id} className="skill-category glass-panel" style={{ padding: '1.25rem 1.75rem', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                  <div 
                    className="skill-category-header" 
                    onClick={() => toggleCategory(cat.id)}
                    style={{ borderBottom: 'none' }}
                  >
                    <div className="skill-category-title">
                      {cat.icon}
                      <span>{cat.title}</span>
                    </div>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}
                    >
                      <ChevronDown size={18} />
                    </motion.div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className="skill-category-content" style={{ paddingBottom: '0.5rem', borderTop: '1px solid var(--border-light)', marginTop: '0.5rem' }}>
                          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontStyle: 'italic', marginBottom: '0.5rem' }}>
                            {cat.description}
                          </p>

                          {cat.skills.map((skill) => (
                            <div key={skill.name} className="skill-bar-wrapper">
                              <div className="skill-bar-info">
                                <span className="skill-name">{skill.name}</span>
                                <span className="skill-pct">{skill.pct}%</span>
                              </div>
                              <div className="skill-bar-bg">
                                <motion.div
                                  className="skill-bar-fill"
                                  initial={{ width: 0 }}
                                  whileInView={{ width: `${skill.pct}%` }}
                                  viewport={{ once: true }}
                                  transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            {/* Certifications callout note */}
            <div 
              className="glass-panel" 
              style={{ 
                padding: '1.25rem 1.75rem', 
                borderRadius: '12px', 
                border: '1px dashed var(--accent-purple)', 
                background: 'rgba(168, 85, 247, 0.03)',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
              }}
            >
              <Award size={24} style={{ color: 'var(--accent-purple)', flexShrink: 0 }} />
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>Verified Credentials</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Infosys Springboard AI-First Software Engineering, Generative AI, and DRDL/DRDO Training Certificates. See credentials below.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
