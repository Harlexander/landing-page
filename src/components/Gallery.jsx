const galleryItems = [
  { src: '/image1.jpeg', alt: 'Accounting concepts training session', label: 'Accounting Concepts Training', className: 'gallery-item-tall' },
  { src: '/image2.jpeg', alt: 'Corporate training workshop', label: 'Corporate Workshop' },
  { src: '/image3.jpeg', alt: 'Financial consulting session', label: 'Financial Consulting' },
  { src: '/image4.jpeg', alt: 'Group training session', label: 'Group Training Session', className: 'gallery-item-wide' },
  { src: '/image5.jpeg', alt: 'Expert consultation', label: 'Expert Consultation' },
  { src: '/image6.jpeg', alt: 'Training workshop', label: 'Training Workshop' },
  { src: '/image7.jpeg', alt: 'Business advisory session', label: 'Business Advisory' },
  { src: '/image8.jpeg', alt: 'Team collaboration', label: 'Team Collaboration' },
  { src: '/image9.jpeg', alt: 'Professional development', label: 'Professional Development' },
];

export default function Gallery() {
  return (
    <section className="gallery section" id="gallery">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Gallery</span>
          <h2>Our Work in Action</h2>
          <p>Capturing moments from our training sessions, workshops, and consulting engagements.</p>
        </div>
        <div className="gallery-grid">
          {galleryItems.map(({ src, alt, label, className }) => (
            <div className={`gallery-item${className ? ` ${className}` : ''}`} key={src}>
              <img src={src} alt={alt} />
              <div className="gallery-overlay">
                <span>{label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
