import { useState, useEffect } from 'react';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#why-us', label: 'Approach' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#testimonials', label: 'Clients' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = document.querySelectorAll('section[id]');
      const scrollY = window.scrollY + 120;
      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        if (id && scrollY >= top && scrollY < top + height) {
          setActiveSection(id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="container nav-container">
        <a href="#home" className="logo">
          <img src="/bacs-logo.png" alt="BACS Nigeria Ltd" className="logo-img" />
          <span className="logo-divider" aria-hidden="true" />
          <div className="logo-text">
            <span className="logo-name">Nigeria Ltd</span>
            <span className="logo-tagline">Business &amp; Accounting Consulting</span>
          </div>
        </a>

        <button
          type="button"
          className="nav-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        {menuOpen && <div className="nav-backdrop" onClick={closeMenu} aria-hidden="true" />}

        <nav aria-label="Primary">
          <ul className={`nav-menu${menuOpen ? ' active' : ''}`}>
            <button
              type="button"
              className="nav-close"
              onClick={closeMenu}
              aria-label="Close navigation menu"
            >
              &times;
            </button>
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`nav-link${activeSection === href.slice(1) ? ' active' : ''}`}
                  onClick={closeMenu}
                >
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="nav-cta" onClick={closeMenu}>
                Contact Us
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
