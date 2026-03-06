const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const features = [
  {
    title: 'Certified Professionals',
    desc: 'Our consultants are certified and experienced in international accounting standards.',
  },
  {
    title: 'Industry Knowledge',
    desc: 'Deep understanding of the Nigerian business environment and regulatory landscape.',
  },
  {
    title: 'Tailored Solutions',
    desc: 'Custom strategies designed to address your specific business challenges.',
  },
];

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <span className="section-label">About Us</span>
            <h2>Your Trusted Partner in Business Growth</h2>
            <p>
              BACS Nigeria Ltd is a leading business and accounting consulting firm. We specialize in providing
              comprehensive business solutions tailored to the unique needs of Nigerian enterprises.
            </p>
            <p>
              Our team of seasoned professionals brings deep expertise in accounting principles,
              financial management, tax advisory, and business strategy. We are committed to helping
              organizations achieve operational excellence and sustainable growth.
            </p>
            <div className="about-features">
              {features.map(({ title, desc }) => (
                <div className="about-feature" key={title}>
                  <div className="feature-icon">
                    <CheckIcon />
                  </div>
                  <div>
                    <h4>{title}</h4>
                    <p>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="about-image">
            <div className="about-img-wrapper">
              <img src="/image4.jpeg" alt="BACS Nigeria consulting session" />
              <div className="experience-badge">
                <span className="exp-number">10+</span>
                <span className="exp-text">Years of Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
