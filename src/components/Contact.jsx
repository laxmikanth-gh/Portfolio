import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';

const Github = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required.';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required.';
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required.';
    
    if (!formData.message.trim()) {
      tempErrors.message = 'Message is required.';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear validation error when user begins typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: "0bbc9fa4-14f3-4f4f-a39f-3c9b58e42701",
          name: formData.name,
          email: formData.email,
          subject: `Portfolio Contact: ${formData.subject}`,
          message: formData.message,
          from_name: formData.name
        })
      });

      const result = await response.json();

      if (result.success) {
        setSubmitSuccess(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        // Clear success banner after 5 seconds
        setTimeout(() => setSubmitSuccess(false), 5000);
      } else {
        setSubmitError(result.message || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      console.error("Form submission error:", err);
      setSubmitError('Failed to send message. Please check your network connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Get In Touch</span>
          <h2 className="section-title">Initiate Collaboration</h2>
        </div>

        <div className="contact-grid">
          {/* Left panel: Info */}
          <div className="contact-info">
            <h3 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Let's Build Something Impactful</h3>
            <p className="contact-info-text">
              I am open to discussions regarding full-time machine learning positions, 
              deep learning model engineering, CV/NLP research, and MLOps integrations. 
              Drop a message or reach out via my social networks.
            </p>

            <div className="contact-methods">
              <a href="mailto:laxmikanthbunny19@gmail.com" className="contact-method-item">
                <div className="contact-method-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="contact-method-lbl">Email Address</span>
                  <p className="contact-method-val">laxmikanthbunny19@gmail.com</p>
                </div>
              </a>

              <div className="contact-method-item">
                <div className="contact-method-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="contact-method-lbl">Location Base</span>
                  <p className="contact-method-val">Hyderabad, India</p>
                </div>
              </div>
            </div>

            <div>
              <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                Professional Networks
              </h4>
              <div className="social-links">
                <a href="https://github.com/laxmikanth-gh" target="_blank" rel="noreferrer" className="social-btn" aria-label="GitHub Profile">
                  <Github size={20} />
                </a>
                <a href="https://linkedin.com/in/laxmikanth-danam" target="_blank" rel="noreferrer" className="social-btn" aria-label="LinkedIn Profile">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Right panel: Glassmorphic form */}
          <div style={{ position: 'relative' }}>
            <form onSubmit={handleSubmit} className="contact-form glass-panel" noValidate>
              <div className="form-group">
                <label htmlFor="name" className="form-label">Full Name</label>
                <div className="form-input-wrapper">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-input"
                    value={formData.name}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    placeholder="Enter your name"
                  />
                  {errors.name && (
                    <span className="form-error">
                      <AlertCircle size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
                      {errors.name}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">Email Address</label>
                <div className="form-input-wrapper">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-input"
                    value={formData.email}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    placeholder="name@company.com"
                  />
                  {errors.email && (
                    <span className="form-error">
                      <AlertCircle size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">Subject</label>
                <div className="form-input-wrapper">
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="form-input"
                    value={formData.subject}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    placeholder="Job opportunity, project, etc."
                  />
                  {errors.subject && (
                    <span className="form-error">
                      <AlertCircle size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
                      {errors.subject}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Detailed Message</label>
                <div className="form-input-wrapper">
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    className="form-input form-textarea"
                    value={formData.message}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    placeholder="How can we collaborate?"
                  />
                  {errors.message && (
                    <span className="form-error">
                      <AlertCircle size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
                      {errors.message}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="btn-premium"
                disabled={isSubmitting}
                style={{
                  alignSelf: 'flex-start',
                  marginTop: '0.5rem',
                  opacity: isSubmitting ? 0.8 : 1,
                  display: 'flex',
                  justifyContent: 'center',
                  minWidth: '160px'
                }}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin" style={{ width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.2)', borderTop: '2px solid #fff', borderRadius: '50%', marginRight: '8px', animation: 'spin 1s linear infinite' }} viewBox="0 0 24 24" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={16} />
                  </>
                )}
              </button>

              {/* SUCCESS BANNER */}
              {submitSuccess && (
                <motion.div 
                  className="form-success-msg"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ marginTop: '1rem' }}
                >
                  <CheckCircle2 size={16} />
                  <span>Your message was transmitted successfully!</span>
                </motion.div>
              )}

              {/* ERROR BANNER */}
              {submitError && (
                <motion.div 
                  className="form-error-msg"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ 
                    marginTop: '1rem',
                    padding: '1rem',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    border: '1px solid rgba(239, 68, 68, 0.2)',
                    color: '#ef4444',
                    fontSize: '0.95rem',
                    textAlign: 'center',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <AlertCircle size={16} />
                  <span>{submitError}</span>
                </motion.div>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Inline styles for spinner keyframes */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
