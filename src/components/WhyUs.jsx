const reasons = [
  {
    num: '01',
    title: 'Experienced Team',
    desc: 'Our consultants bring decades of combined experience across multiple industries and sectors in Nigeria and internationally.',
  },
  {
    num: '02',
    title: 'Client-Centric Approach',
    desc: 'We take time to understand your unique challenges and deliver personalized solutions that drive real results for your business.',
  },
  {
    num: '03',
    title: 'Proven Track Record',
    desc: 'Over 500 satisfied clients across various industries trust us with their accounting and business consulting needs.',
  },
  {
    num: '04',
    title: 'Regulatory Compliance',
    desc: 'We stay current with Nigerian regulations, IFRS standards, and tax laws to keep your business fully compliant.',
  },
  {
    num: '05',
    title: 'Affordable Pricing',
    desc: 'Quality consulting services at competitive rates. We offer flexible engagement models to suit businesses of all sizes.',
  },
  {
    num: '06',
    title: 'Ongoing Support',
    desc: "We don't just consult and leave. Our team provides continuous support to ensure sustained business improvement.",
  },
];

export default function WhyUs() {
  return (
    <section className="why-us section" id="why-us">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Why Choose Us</span>
          <h2>The BACS Advantage</h2>
          <p>What sets us apart from other consulting firms in Nigeria.</p>
        </div>
        <div className="why-us-grid">
          {reasons.map(({ num, title, desc }) => (
            <div className="why-card" key={num}>
              <div className="why-number">{num}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
