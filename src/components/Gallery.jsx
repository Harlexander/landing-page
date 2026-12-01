import { useState, useEffect } from 'react';

const galleryItems = [
  { src: '/image1.jpeg', alt: 'Accounting concepts training session', label: 'Accounting Concepts Training', className: 'gallery-item-tall' },
  { src: '/image2.jpeg', alt: 'Corporate training workshop', label: 'Corporate Workshop' },
  { src: '/image3.jpeg', alt: 'Financial consulting session', label: 'Financial Consulting' },
  { src: '/image4.jpeg', alt: 'Group training session', label: 'Group Training Session', className: 'gallery-item-wide' },
  { src: '/image5.jpeg', alt: 'Expert consultation', label: 'Client Consultation' },
  { src: '/image6.jpeg', alt: 'Training workshop', label: 'Finance Team Workshop' },
  { src: '/image7.jpeg', alt: 'Business advisory session', label: 'Business Advisory' },
  { src: '/image8.jpeg', alt: 'Team collaboration', label: 'Team Collaboration' },
  { src: '/image9.jpeg', alt: 'Professional development', label: 'Professional Development' },
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i + 1) % galleryItems.length);
      if (e.key === 'ArrowLeft') setActiveIndex((i) => (i - 1 + galleryItems.length) % galleryItems.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? galleryItems[activeIndex] : null;

  return (
    <section className="gallery section" id="gallery">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">In Practice</span>
          <h2>Workshops, training, and client engagements.</h2>
          <p>Snapshots from our corporate accounting sessions and advisory workshops across Nigeria.</p>
        </div>

        <div className="gallery-grid">
          {galleryItems.map(({ src, alt, label, className }, index) => (
            <button
              type="button"
              className={`gallery-item${className ? ` ${className}` : ''}`}
              key={src}
              onClick={() => setActiveIndex(index)}
              aria-label={`View ${label}`}
            >
              <img src={src} alt={alt} loading="lazy" />
              <span className="gallery-caption">
                <span>{label}</span>
                <span className="gallery-caption-hint">View</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.label}
          onClick={() => setActiveIndex(null)}
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={activeItem.src} alt={activeItem.alt} />
            <div className="lightbox-bar">
              <span>
                {activeItem.label} ({activeIndex + 1} / {galleryItems.length})
              </span>
              <div className="lightbox-controls">
                <button
                  type="button"
                  className="lightbox-btn"
                  onClick={() => setActiveIndex((activeIndex - 1 + galleryItems.length) % galleryItems.length)}
                >
                  Prev
                </button>
                <button
                  type="button"
                  className="lightbox-btn"
                  onClick={() => setActiveIndex((activeIndex + 1) % galleryItems.length)}
                >
                  Next
                </button>
                <button
                  type="button"
                  className="lightbox-btn"
                  onClick={() => setActiveIndex(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
