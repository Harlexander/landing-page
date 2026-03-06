const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const testimonials = [
  {
    text: "BACS Nigeria transformed our financial reporting process. Their team's expertise in Nigerian accounting standards is exceptional. Highly recommended for any growing business.",
    name: 'Adebayo Olumide',
    role: 'CEO, TechVentures Nigeria',
    initials: 'AO',
  },
  {
    text: 'The corporate training sessions organized by BACS were incredibly insightful. Our finance team now has a much stronger understanding of IFRS standards and best practices.',
    name: 'Funke Nwosu',
    role: 'CFO, GreenField Industries',
    initials: 'FN',
  },
  {
    text: 'Their tax advisory service saved us significant costs. BACS helped us restructure our tax strategy and ensured full FIRS compliance. Outstanding professional service.',
    name: 'Emeka Ibe',
    role: 'MD, Swift Logistics Ltd',
    initials: 'EI',
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials section" id="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Testimonials</span>
          <h2>What Our Clients Say</h2>
          <p>Hear from businesses we've helped transform and grow.</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map(({ text, name, role, initials }) => (
            <div className="testimonial-card" key={name}>
              <div className="testimonial-stars">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>
              <p>"{text}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">{initials}</div>
                <div>
                  <strong>{name}</strong>
                  <span>{role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
