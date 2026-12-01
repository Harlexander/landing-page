const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="pillar-icon">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const pillars = [
  {
    title: 'Certified Accounting Professionals',
    desc: 'Consultants grounded in IFRS and local statutory reporting requirements.',
  },
  {
    title: 'Nigerian Regulatory Fluency',
    desc: 'Practical guidance across Nigeria Revenue Services (NRS) filings, state tax obligations, and corporate governance.',
  },
  {
    title: 'Hands-On Capability Building',
    desc: 'We work alongside your internal finance staff so improvements stick after an engagement.',
  },
];

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about-grid">
          <figure className="about-media">
            <img src="/image4.jpeg" alt="BACS Nigeria Ltd consulting and team training session" />
            <figcaption className="about-media-meta">
              <strong>10+ Years in Practice</strong>
              <span>Accounting, Tax &amp; Board Training</span>
            </figcaption>
          </figure>

          <div className="about-content">
            <span className="section-kicker">About the Firm</span>
            <h2 className="editorial-heading">Steady financial stewardship for Nigerian businesses.</h2>
            <p>
              BACS Nigeria Ltd is a fast-growing, Lagos-based business and accounting consulting
              firm supporting SMEs, logistics operators, industrial firms, and service organizations
              with dependable financial systems.
            </p>
            <p>
              From monthly bookkeeping and governance evaluations to tax structuring and executive
              workshops, our work gives leadership clear numbers they can act on.
            </p>

            <div className="about-pillars">
              {pillars.map(({ title, desc }) => (
                <div className="about-pillar" key={title}>
                  <span className="pillar-badge" aria-hidden="true">
                    <CheckIcon />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
