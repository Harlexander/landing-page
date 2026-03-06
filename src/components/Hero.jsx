import { useEffect, useRef } from 'react';

const stats = [
  { number: '500+', label: 'Clients Served' },
  { number: '10+', label: 'Years Experience' },
  { number: '98%', label: 'Client Satisfaction' },
];

export default function Hero() {
  const statsRef = useRef(null);
  const animated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          statsRef.current?.querySelectorAll('.stat-number').forEach((counter) => {
            const target = counter.textContent;
            const num = parseInt(target);
            if (isNaN(num)) return;
            const suffix = target.replace(/[0-9]/g, '');
            let current = 0;
            const increment = num / 40;
            const timer = setInterval(() => {
              current += increment;
              if (current >= num) {
                counter.textContent = target;
                clearInterval(timer);
              } else {
                counter.textContent = Math.floor(current) + suffix;
              }
            }, 30);
          });
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-bg"></div>
      <div className="container hero-content">
        <div className="hero-text">
          <span className="hero-badge">Trusted Business Consulting Partner</span>
          <h1>
            Expert Business &amp; Accounting{' '}
            <span className="highlight">Consulting Solutions</span>
          </h1>
          <p>
            Empowering Nigerian businesses with professional accounting, financial advisory, and
            business consulting services. We help you navigate complex business landscapes with
            confidence.
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">
              Get Free Consultation
            </a>
            <a href="#services" className="btn btn-outline-white">
              Our Services
            </a>
          </div>
          <div className="hero-stats" ref={statsRef}>
            {stats.map(({ number, label }) => (
              <div className="stat" key={label}>
                <span className="stat-number">{number}</span>
                <span className="stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
