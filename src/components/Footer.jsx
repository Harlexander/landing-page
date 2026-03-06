const quickLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

const serviceLinks = [
  'Accounting & Bookkeeping',
  'Tax Advisory',
  'Business Strategy',
  'Financial Advisory',
  'Corporate Training',
  'Audit & Assurance',
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <a href="#" className="logo footer-logo">
              <span className="logo-icon">B</span>
              <div className="logo-text">
                <span className="logo-name">BACS Nigeria Ltd</span>
                <span className="logo-tagline">Business &amp; Accounting Consulting</span>
              </div>
            </a>
            <p>
              Your trusted partner for professional business and accounting consulting services in
              Nigeria.
            </p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map(({ href, label }) => (
                <li key={href}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-services">
            <h4>Our Services</h4>
            <ul>
              {serviceLinks.map((label) => (
                <li key={label}><a href="#services">{label}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-contact">
            <h4>Contact Info</h4>
            <ul>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <a href="tel:+2349062824419">+234 906 282 4419</a>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <a href="mailto:info@bacsnigeria.com">info@bacsnigeria.com</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 BACS Nigeria Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
