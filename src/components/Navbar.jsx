import React, { useState } from 'react';
import img1 from '../assets/images/logo-acema.png';
import '../assets/styles/Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* LOGO */}
        <div className="navbar-logo">
          <img src={img1} alt="Logo" className="logo-image" />
        </div>

        {/* LINKS */}
        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <a href="#inicio" className="nav-link">Inicio</a>

          <div 
            className="nav-dropdown"
            onMouseEnter={() => setShowDropdown(true)}
            onMouseLeave={() => setShowDropdown(false)}
          >
            <span className="nav-link">Servicios</span>

            {showDropdown && (
              <div className="dropdown-menu">
                <a href="#servicios-1">Consultoría</a>
                <a href="#servicios-2">Ingeniería</a>
                <a href="#servicios-3">Instalación</a>
              </div>
            )}
          </div>

          <a href="#proyectos" className="nav-link">Proyectos</a>
          <a href="#contactanos" className="nav-link">Contáctanos</a>
          <a href="#blog" className="nav-link">Blog</a>
          <a href="#pqrs" className="nav-link">PQRS</a>
          <a href="#tratamiento" className="nav-link">Tratamiento de datos</a>
        </div>

        {/* HAMBURGUESA */}
        <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>
    </nav>
  );
};

export default Navbar;
