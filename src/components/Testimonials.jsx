const testimonials = [
  {
    text: 'BACS Nigeria restructured our monthly financial reporting and brought our ledgers in line with IFRS. We now close our books on schedule every month.',
    name: 'Adebayo Olumide',
    role: 'Chief Executive Officer, TechVentures Nigeria',
  },
  {
    text: 'Their corporate training workshops gave our finance team practical clarity on IFRS standards and internal controls that we apply daily.',
    name: 'Funke Nwosu',
    role: 'Chief Financial Officer, GreenField Industries',
  },
  {
    text: 'Working with BACS on our tax advisory eliminated recurring filing penalties and gave us full confidence during Nigeria Revenue Services (NRS) reviews.',
    name: 'Emeka Ibe',
    role: 'Managing Director, Swift Logistics Ltd',
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials section" id="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Client Perspectives</span>
          <h2>Trusted by finance leaders and business owners.</h2>
          <p>Feedback from organizations we support across accounting, tax, and training.</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map(({ text, name, role }) => (
            <blockquote className="testimonial-card" key={name}>
              <div>
                <div className="testimonial-quote-mark" aria-hidden="true">&ldquo;</div>
                <p className="testimonial-text">{text}</p>
              </div>
              <footer className="testimonial-author">
                <strong>{name}</strong>
                <span>{role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
