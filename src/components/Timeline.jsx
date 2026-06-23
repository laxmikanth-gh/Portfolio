import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award } from 'lucide-react';

const TIMELINE_DATA = [
  {
    id: 1,
    year: 'Expected Aug 2027',
    role: 'B.Tech – Computer Science (Data Science)',
    company: 'Malla Reddy College of Engineering – Secunderabad',
    details: [
      'Focusing on Machine Learning models, Deep Learning architectures, and statistical data pipelines.',
      'Maintaining a cumulative CGPA of 7.5 / 10.'
    ],
    type: 'education'
  },
  {
    id: 2,
    year: '2026',
    role: 'Data Science Intern',
    company: 'Cognifyz IT Solutions',
    details: [
      'Cleaned and analysed real-world datasets, executing exploratory data analysis (EDA) to extract trends.',
      'Constructed visualizations using Matplotlib/Seaborn and supported feature engineering for ML pipelines.'
    ],
    type: 'work'
  },
  {
    id: 3,
    year: 'Jan 2024 – Jul 2024',
    role: 'Industrial Trainee – Data & Systems Analysis',
    company: 'Defence Research and Development Laboratory (DRDL), DRDO – Hyderabad, India',
    details: [
      'Analysed complex defence sensor and test datasets.',
      'Generated structured reports that improved decision-making accuracy and project visibility.',
      'Gained hands-on exposure to ETL pipelines, industrial data standards, and compliance reporting workflows.'
    ],
    type: 'research'
  },
  {
    id: 4,
    year: 'Jul 2024',
    role: 'Diploma – Electronics & Communications Engineering',
    company: 'TKR College of Engineering – Meerpet, Hyderabad',
    details: [
      'Studied electronic circuits, signal processing, and microcontroller architectures.',
      'Graduated with a CGPA of 7.7 / 10.'
    ],
    type: 'education'
  },
  {
    id: 5,
    year: '2021',
    role: 'SSC – Secondary School Certificate',
    company: 'Sri Sai Grammar High School – Hyderabad, India',
    details: [
      'Completed secondary schooling with a perfect GPA of 10 / 10.'
    ],
    type: 'ssc'
  }
];

export default function Timeline() {
  return (
    <section id="experience" className="section-padding" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Chronological Journey</span>
          <h2 className="section-title">Education & Experience</h2>
        </div>

        <div className="timeline-wrapper">
          {/* Central Line connector */}
          <div className="timeline-line" />

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {TIMELINE_DATA.map((item, index) => {
              const isEven = index % 2 === 0;
              
              // Slide in direction
              const cardVariants = {
                hidden: { 
                  opacity: 0, 
                  x: window.innerWidth < 768 ? 30 : (isEven ? -60 : 60),
                  y: 10
                },
                visible: { 
                  opacity: 1, 
                  x: 0,
                  y: 0,
                  transition: { 
                    duration: 0.8, 
                    ease: [0.16, 1, 0.3, 1] 
                  }
                }
              };

              return (
                <div key={item.id} className="timeline-item">
                  {/* Floating timeline dot */}
                  <motion.div 
                    className="timeline-node"
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: '-20%' }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    style={{
                      borderColor: item.type === 'research' ? 'var(--accent-purple)' : 'var(--accent-cyan)',
                      boxShadow: item.type === 'research' ? 'var(--glow-shadow-purple)' : 'var(--glow-shadow-cyan)'
                    }}
                  />

                  {/* Scrolling card */}
                  <motion.div
                    className="timeline-card glass-panel glass-panel-hover"
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-15%' }}
                    style={{
                      borderLeft: item.type === 'research' ? '3px solid var(--accent-purple)' : '1px solid var(--glass-border)',
                      textAlign: 'left'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <span className="timeline-year">{item.year}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                        {item.type === 'education' ? <GraduationCap size={14} /> : item.type === 'ssc' ? <Award size={14} /> : <Briefcase size={14} />}
                        <span style={{ textTransform: 'capitalize' }}>{item.type}</span>
                      </span>
                    </div>

                    <h3 className="timeline-card-title">{item.role}</h3>
                    <h4 className="timeline-card-company">{item.company}</h4>

                    <ul className="timeline-card-details">
                      {item.details.map((detail, dIdx) => (
                        <li key={dIdx}>{detail}</li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
