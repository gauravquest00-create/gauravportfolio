// src/pages/Contact.jsx
import { motion } from "framer-motion";
import SectionTitle from "../components/common/SectionTitle";
import Card from "../components/common/Card";

const Contact = () => {
  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
      <SectionTitle 
        title="Get In Touch" 
        subtitle="Have a project in mind? Let's build something awesome." 
      />
      
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card style={{ padding: '2.5rem' }}>
            <form>
              {/* Name Field */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', color: '#9CA3AF', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                  Your Name
                </label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  style={{ 
                    width: '100%', 
                    padding: '0.75rem', 
                    background: '#111827', 
                    border: '1px solid #1F2937', 
                    borderRadius: '6px',
                    color: '#E5E7EB',
                    fontFamily: 'inherit',
                    outline: 'none',
                    transition: 'border-color 0.3s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#22C55E'}
                  onBlur={(e) => e.target.style.borderColor = '#1F2937'}
                />
              </div>

              {/* Email Field */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', color: '#9CA3AF', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                  Email Address
                </label>
                <input 
                  type="email" 
                  placeholder="your@email.com" 
                  style={{ 
                    width: '100%', 
                    padding: '0.75rem', 
                    background: '#111827', 
                    border: '1px solid #1F2937', 
                    borderRadius: '6px',
                    color: '#E5E7EB',
                    fontFamily: 'inherit',
                    outline: 'none',
                    transition: 'border-color 0.3s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#22C55E'}
                  onBlur={(e) => e.target.style.borderColor = '#1F2937'}
                />
              </div>

              {/* Message Field */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', color: '#9CA3AF', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                  Your Message
                </label>
                <textarea 
                  rows="5" 
                  placeholder="Tell me about your project..." 
                  style={{ 
                    width: '100%', 
                    padding: '0.75rem', 
                    background: '#111827', 
                    border: '1px solid #1F2937', 
                    borderRadius: '6px',
                    color: '#E5E7EB',
                    fontFamily: 'inherit',
                    resize: 'vertical',
                    outline: 'none',
                    transition: 'border-color 0.3s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#22C55E'}
                  onBlur={(e) => e.target.style.borderColor = '#1F2937'}
                />
              </div>

              <button 
                className="btn-primary" 
                style={{ 
                  width: '100%', 
                  padding: '12px',
                  fontSize: '1rem',
                  fontWeight: 'bold'
                }}
              >
                Send Message
              </button>
            </form>
          </Card>
        </motion.div>
        
        {/* Contact Info Below Form */}
        <div style={{ textAlign: 'center', marginTop: '2.5rem', color: '#9CA3AF' }}>
          <p style={{ fontSize: '0.95rem' }}>Or reach out directly:</p>
          <p style={{ color: '#22C55E', marginTop: '0.5rem', fontWeight: 'bold' }}>
            gaurav.work87@gmail.com
          </p>
          <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
            <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = '#22C55E'} onMouseLeave={(e) => e.target.style.color = '#9CA3AF'}>
              GitHub
            </a>
            <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = '#22C55E'} onMouseLeave={(e) => e.target.style.color = '#9CA3AF'}>
              LinkedIn
            </a>
            <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = '#22C55E'} onMouseLeave={(e) => e.target.style.color = '#9CA3AF'}>
              Twitter
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;