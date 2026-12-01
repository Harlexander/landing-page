const metrics = [
  { value: '10+ yrs', label: 'Accounting & advisory practice' },
  { value: 'NRS / IFRS', label: 'Standards-aligned compliance' },
  { value: 'Nationwide', label: 'Lagos practice, pan-Nigeria reach' },
];

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div>
          <span className="hero-eyebrow">Lagos, Nigeria &bull; Est. Practice</span>
          <h1>Accounting, tax, and business advisory built for clarity.</h1>
          <p className="hero-lead">
            BACS Nigeria Ltd partners with growing enterprises and established institutions to
            strengthen financial reporting, maintain Nigeria Revenue Services (NRS) compliance, and
            train finance teams.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-gold">
              Schedule a Consultation
            </a>
            <a href="#services" className="btn btn-outline-light">
              View Practice Areas
            </a>
          </div>
          <dl className="hero-metrics">
            {metrics.map(({ value, label }) => (
              <div key={label}>
                <dt className="metric-value">{value}</dt>
                <dd className="metric-label">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="hero-figure">
          <img
            src="/image1.jpeg"
            alt="BACS Nigeria Ltd accounting concepts training workshop"
          />
          <figcaption className="hero-figcaption">
            <strong>Board &amp; Executive Training</strong>
            <span>Lagos &amp; Nationwide</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
