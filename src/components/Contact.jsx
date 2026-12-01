import { useState } from 'react';

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const EmailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const LocationIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const serviceOptions = [
  { value: '', label: 'Select a practice area' },
  { value: 'accounting', label: 'Accounting & Bookkeeping' },
  { value: 'tax', label: 'Local & International Tax Advisory' },
  { value: 'strategy', label: 'Business Strategy' },
  { value: 'financial', label: 'Financial Advisory' },
  { value: 'training', label: 'Board & Executive Training' },
  { value: 'governance', label: 'Corporate Governance Evaluation' },
  { value: 'other', label: 'Other Inquiry' },
];

export default function Contact({ selectedService = '', onServiceChange }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submittedLinks, setSubmittedLinks] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const serviceLabel =
      serviceOptions.find((opt) => opt.value === selectedService)?.label || 'General Inquiry';

    const subject = encodeURIComponent(`Consultation Inquiry: ${serviceLabel} — ${formData.name}`);
    const bodyText = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      formData.phone ? `Phone: ${formData.phone}` : null,
      `Service: ${serviceLabel}`,
      '',
      formData.message,
    ]
      .filter(Boolean)
      .join('\n');

    const mailtoUrl = `mailto:info@bacs.com.ng?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
    const whatsappUrl = `https://wa.me/2349062824419?text=${encodeURIComponent(bodyText)}`;

    setSubmittedLinks({ mailtoUrl, whatsappUrl });
    window.location.href = mailtoUrl;
  };

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Contact</span>
          <h2>Get in touch with our team.</h2>
          <p>Reach us directly by phone, email, or WhatsApp, or prepare an inquiry below.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-card">
              <div className="contact-icon" aria-hidden="true"><PhoneIcon /></div>
              <div>
                <h3>Phone</h3>
                <a href="tel:+2349062824419">+234 906 282 4419</a>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon gold" aria-hidden="true"><EmailIcon /></div>
              <div>
                <h3>Email</h3>
                <a href="mailto:info@bacs.com.ng">info@bacs.com.ng</a>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon emerald" aria-hidden="true"><LocationIcon /></div>
              <div>
                <h3>Office</h3>
                <p>Lagos, Nigeria</p>
              </div>
            </div>

            <div className="qr-card">
              <img src="/whatsapp-qr.jpeg" alt="BACS Nigeria WhatsApp QR code" />
              <div>
                <h3>Message on WhatsApp</h3>
                <p>
                  Scan the QR code or{' '}
                  <a href="https://wa.me/2349062824419" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                    open WhatsApp chat
                  </a>{' '}
                  for quick scheduling.
                </p>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="+234..."
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="service">Practice Area</label>
                  <select
                    id="service"
                    name="service"
                    value={selectedService}
                    onChange={(e) => onServiceChange?.(e.target.value)}
                  >
                    {serviceOptions.map(({ value, label }) => (
                      <option value={value} key={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">How can we help?</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Share a brief overview of your business and what you need..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                Prepare Email Inquiry
              </button>

              {submittedLinks && (
                <div className="form-feedback" role="status">
                  <span>Your email client should open with this inquiry.</span>
                  <a href={submittedLinks.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    Send via WhatsApp instead
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
