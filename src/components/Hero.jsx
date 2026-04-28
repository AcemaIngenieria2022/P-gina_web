import React, { useState, useEffect } from 'react';
import '../assets/styles/Hero.css';

// importa tus imágenes
import img1 from '../assets/images/hero1.jpg';
import img2 from '../assets/images/hero2.png';
import img3 from '../assets/images/hero3.jpg';

const images = [img1, img2, img3];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  // cambio automático cada 5s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">

      {/* IMAGENES */}
      <div className="hero-slider">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="hero"
            className={`hero-image ${index === current ? 'active' : ''}`}
          />
        ))}
      </div>

      {/* OVERLAY */}
      <div className="hero-overlay"></div>

      {/* CONTENIDO */}
       <div className="hero-content">
  <div 
    className="scroll-down"
    onClick={() => {
      document.getElementById('nosotros')?.scrollIntoView({ behavior: 'smooth' });
    }}
  >
    <i className="fas fa-chevron-down"></i>
  </div>
</div>


    </section>
  );
};

export default Hero;
