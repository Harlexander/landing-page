const principles = [
  {
    num: '01',
    title: 'Senior-Led Engagements',
    desc: 'Every client works directly with experienced consultants who understand multi-sector Nigerian operations.',
  },
  {
    num: '02',
    title: 'Built Around Your Operations',
    desc: 'We adapt reporting and controls to fit how your business actually runs, rather than forcing rigid templates.',
  },
  {
    num: '03',
    title: 'Proven Track Record',
    desc: 'From emerging SMEs to established logistics and industrial groups, our reputation is built on repeat trust.',
  },
  {
    num: '04',
    title: 'Current Statutory Alignment',
    desc: 'We stay ahead of Nigeria Revenue Services (NRS) updates, Finance Act changes, and IFRS requirements so there are no compliance surprises.',
  },
  {
    num: '05',
    title: 'Transparent Engagement Terms',
    desc: 'Clear scope and predictable retainers tailored to your company size and reporting cadence.',
  },
  {
    num: '06',
    title: 'Continuity Beyond Delivery',
    desc: 'We remain available for board reviews, tax queries, and staff onboarding long after initial setup.',
  },
];

export default function WhyUs() {
  return (
    <section className="why-us section" id="why-us">
      <div className="container">
        <div className="approach-layout">
          <div className="approach-intro">
            <span className="section-kicker">Our Approach</span>
            <h2 className="editorial-heading">Why organizations stay with BACS.</h2>
            <p>
              Reliable accounting is not just year-end compliance—it is the foundation for pricing,
              hiring, credit, and growth decisions every month.
            </p>
            <a href="#contact" className="btn btn-secondary">
              Discuss Your Needs
            </a>
          </div>

          <ol className="approach-list">
            {principles.map(({ num, title, desc }) => (
              <li className="approach-item" key={num}>
                <span className="approach-num">{num}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
