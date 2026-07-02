// src/components/common/SectionTitle.jsx
const SectionTitle = ({ title, subtitle }) => {
  return (
    <div className="section-title" style={{ marginBottom: '3rem', textAlign: 'center' }}>
      <h2 style={{ fontSize: '2.5rem', color: '#22C55E', marginBottom: '0.5rem' }}>
        {title}
      </h2>
      {subtitle && (
        <p style={{ color: '#9CA3AF', fontSize: '1.1rem' }}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;