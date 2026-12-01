import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import BackToTop from './components/BackToTop';

function App() {
  const [selectedService, setSelectedService] = useState('');

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services onSelectService={setSelectedService} />
        <WhyUs />
        <Gallery />
        <Testimonials />
        <CTA />
        <Contact selectedService={selectedService} onServiceChange={setSelectedService} />
      </main>
      <Footer />
      <WhatsAppFloat />
      <BackToTop />
    </>
  );
}

export default App;
