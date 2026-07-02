// src/components/ResumePDF.jsx
import React from 'react';

const ResumePDF = React.forwardRef((props, ref) => {
  return (
    <div ref={ref} style={{ 
      background: '#0A0F14', 
      color: '#E5E7EB', 
      fontFamily: "'JetBrains Mono', monospace",
      padding: '2rem',
      maxWidth: '900px',
      margin: '0 auto',
      position: 'relative',
      overflow: 'hidden',
      borderRadius: '16px',
      border: '1px solid #1F2937'
    }}>
      {/* Watermark */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%) rotate(-30deg)',
        opacity: 0.15,
        pointerEvents: 'none',
        zIndex: 0
      }}>
        <img src="/navbar.png" alt="watermark" style={{ width: '300px', height: 'auto' }} />
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <h1 style={{ fontSize: '2.8rem', color: '#22C55E', letterSpacing: '2px', marginBottom: '0.2rem' }}>GAURAV</h1>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', color: '#E5E7EB', marginBottom: '1.5rem' }}>
          <span>📍 Gurugram, India</span>
          <span>📞 +91-9636291282</span>
          <span>✉️ gaurav.work87@gmail.com</span>
          <span>🐙 github.com/your-username</span>
        </div>

        {/* Professional Summary */}
        <div style={{ marginTop: '1.8rem' }}>
          <h2 style={{ color: '#22C55E', borderBottom: '2px solid #1F2937', paddingBottom: '0.3rem', marginBottom: '1rem', fontSize: '1.4rem', letterSpacing: '1px' }}>PROFESSIONAL SUMMARY</h2>
          <p style={{ lineHeight: '1.6', fontSize: '0.95rem' }}>Full Stack Developer with hands-on experience in building real-world, production-ready web applications. Strong understanding of frontend and backend technologies, system architecture, and database design. Skilled at solving business problems using technology, optimizing workflows, and delivering scalable solutions. Actively seeking remote opportunities where I can contribute to impactful projects and grow as a developer.</p>
        </div>

        {/* Technical Skills */}
        <div style={{ marginTop: '1.8rem' }}>
          <h2 style={{ color: '#22C55E', borderBottom: '2px solid #1F2937', paddingBottom: '0.3rem', marginBottom: '1rem', fontSize: '1.4rem', letterSpacing: '1px' }}>TECHNICAL SKILLS</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
            {['React.js','Vite','HTML5','CSS3','PWA','Node.js','Express.js','REST API','MongoDB','PostgreSQL','SQL','Git','GitHub','Postman','Vercel','Render','Google Apps Script','System Design','AI-assisted Dev'].map(skill => (
              <span key={skill} style={{ background: '#0A0F14', border: '1px solid #1F2937', padding: '0.2rem 0.8rem', borderRadius: '20px', fontSize: '0.8rem', color: '#E5E7EB' }}>{skill}</span>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div style={{ marginTop: '1.8rem' }}>
          <h2 style={{ color: '#22C55E', borderBottom: '2px solid #1F2937', paddingBottom: '0.3rem', marginBottom: '1rem', fontSize: '1.4rem', letterSpacing: '1px' }}>PROJECTS</h2>
          <div style={{ marginBottom: '1rem' }}>
            <strong style={{ color: '#22C55E' }}>DealNexis CRM (SaaS):</strong> Designed and developed a scalable CRM platform with multi-tenant architecture. Implemented automated lead management, enabling businesses to track, organize, and convert leads efficiently. Focused on backend performance, modular code structure, and real-time data handling.
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong style={{ color: '#22C55E' }}>WebCraft (Agency Platform):</strong> Built a complete web platform for a development agency, including portfolio showcase and client project management system. Improved user experience with responsive UI and optimized performance.
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong style={{ color: '#22C55E' }}>LuxuryNest (Real Estate Website):</strong> Developed a responsive company website with dynamic property listings. Integrated Google Apps Script to automate lead capture, reducing manual effort and improving response time.
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong style={{ color: '#22C55E' }}>Authify (Authentication System):</strong> Created a secure OAuth-based authentication system using Google and GitHub login. Handled session management and implemented security best practices for safe user access.
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong style={{ color: '#22C55E' }}>IronParadise (Gym Management System):</strong> Built a custom management system to handle member data, attendance tracking, and subscription workflows. Simplified operations and improved overall efficiency for gym management.
          </div>
        </div>

        {/* Work Experience */}
        <div style={{ marginTop: '1.8rem' }}>
          <h2 style={{ color: '#22C55E', borderBottom: '2px solid #1F2937', paddingBottom: '0.3rem', marginBottom: '1rem', fontSize: '1.4rem', letterSpacing: '1px' }}>WORK EXPERIENCE</h2>
          <div style={{ marginBottom: '0.8rem' }}>
            <div style={{ fontWeight: 'bold' }}>Real Estate Sales Executive</div>
            <div style={{ fontSize: '0.85rem', color: '#E5E7EB', opacity: 0.7 }}>Sept 2024 – Present</div>
            <ul style={{ paddingLeft: '1.2rem' }}>
              <li>Managed complete client lifecycle from inquiry to deal closure, ensuring strong customer relationships.</li>
              <li>Identified inefficiencies in manual processes and developed an internal lead-tracking system to automate follow-ups.</li>
              <li>Used technical skills to improve data organization and streamline property matching, increasing operational efficiency.</li>
            </ul>
          </div>
        </div>

        {/* Education */}
        <div style={{ marginTop: '1.8rem' }}>
          <h2 style={{ color: '#22C55E', borderBottom: '2px solid #1F2937', paddingBottom: '0.3rem', marginBottom: '1rem', fontSize: '1.4rem', letterSpacing: '1px' }}>EDUCATION</h2>
          <p><strong>Bachelor of Computer Applications (BCA)</strong><br />Lords University, Alwar, Rajasthan (2021 – 2024)</p>
        </div>
      </div>
    </div>
  );
});

export default ResumePDF;