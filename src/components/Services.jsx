const services = [
  {
    id: 'accounting',
    tag: 'IFRS & Ledgers',
    title: 'Accounting & Bookkeeping',
    desc: 'Structured ledger management, monthly reconciliations, and financial statements prepared to Nigerian and international standards.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M7 9h10M7 13h6M7 17h4" />
      </svg>
    ),
  },
  {
    id: 'tax',
    tag: 'NRS & Cross-Border',
    title: 'Local & International Tax Advisory',
    desc: 'Corporate tax planning, VAT/WHT filings, international tax advisory, and Nigeria Revenue Services (NRS) representation to keep obligations accurate.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    id: 'strategy',
    tag: 'Growth & Operations',
    title: 'Business Strategy',
    desc: 'Commercial planning for market entry, unit economics, and operational restructuring across competitive Nigerian sectors.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </svg>
    ),
  },
  {
    id: 'financial',
    tag: 'Planning & Capital',
    title: 'Financial Advisory',
    desc: 'Cash-flow forecasting, budgeting frameworks, and investment appraisals that give management clear visibility.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 20h16M7 16v-5M12 16V7M17 16v-8" />
      </svg>
    ),
  },
  {
    id: 'training',
    tag: 'Leadership & Boards',
    title: 'Board & Executive Training',
    desc: 'Targeted workshops for boards, directors, and senior executives covering financial oversight, IFRS literacy, and governance responsibilities.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: 'governance',
    tag: 'Board & Controls',
    title: 'Corporate Governance Evaluation',
    desc: 'Structured board performance evaluations, governance framework reviews, and control assessments that strengthen oversight and compliance.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

const serviceColors = {
  accounting: { accent: 'var(--cobalt)', tint: 'var(--cobalt-tint)' },
  tax: { accent: 'var(--emerald)', tint: 'var(--emerald-tint)' },
  strategy: { accent: 'var(--gold)', tint: 'var(--gold-tint)' },
  financial: { accent: 'var(--teal)', tint: 'var(--teal-tint)' },
  training: { accent: 'var(--indigo)', tint: 'var(--indigo-tint)' },
  governance: { accent: 'var(--burgundy)', tint: 'var(--burgundy-tint)' },
};

export default function Services({ onSelectService }) {
  return (
    <section className="services section" id="services">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Practice Areas</span>
          <h2>Focused consulting for every stage of your business.</h2>
          <p>
            Select a practice area below to start a conversation with our team about your specific
            requirements.
          </p>
        </div>

        <div className="services-grid">
          {services.map(({ id, tag, title, desc, icon }) => {
            const palette = serviceColors[id] || { accent: 'var(--cobalt)', tint: 'var(--cobalt-tint)' };
            return (
              <article
                className="service-card"
                key={id}
                style={{ '--card-accent': palette.accent, '--card-tint': palette.tint }}
              >
                <div className="service-card-top">
                  <div className="service-icon" aria-hidden="true">
                    {icon}
                  </div>
                  <span className="service-tag">{tag}</span>
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
                <a
                  href="#contact"
                  className="service-link"
                  onClick={() => onSelectService?.(id)}
                >
                  Inquire about {title} &rarr;
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
