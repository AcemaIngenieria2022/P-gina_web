import React from "react";
import "../assets/styles/Footer.css";
import logo from "../assets/images/logo-acema.png";

import {
  FaWhatsapp,
  FaMapMarkerAlt,
  FaEnvelope,
  FaBriefcase,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-content">

          {/* LOGO */}
          <div className="footer-brand">
            <img src={logo} alt="ACEMA Ingeniería" className="footer-logo" />
          </div>

          {/* CONTACTO */}
          <div className="footer-contact">
            <div className="contact-item">
              <FaWhatsapp className="icon-blue" />
              <span>(+57) 301 4577572</span>
            </div>

            <div className="contact-item">
              <FaMapMarkerAlt className="icon-blue" />
              <span>Calle 48A #81 A 30 Calasanz - Medellín</span>
            </div>

            <div className="contact-item">
              <FaEnvelope className="icon-blue" />
              <span>Comercial@acemaingenieria.com</span>
            </div>

            <div className="contact-item">
              <FaBriefcase className="icon-blue" />
              <a href="#" className="work-link">
                Trabaja con nosotros
              </a>
            </div>
          </div>

          {/* REDES */}
          <div className="footer-social">
            <p className="social-label">Síguenos:</p>

            <div className="social-icons">
              <a href="#" className="social-link">
                <FaInstagram />
              </a>

              <a href="#" className="social-link">
                <FaLinkedin />
              </a>
            </div>
          </div>

          {/* MINI MAPA */}
          <div className="footer-map">
            <iframe
              title="Ubicación ACEMA"
              src="https://www.google.com/maps?q=Calle+48A+%2381A-30,+Medell%C3%ADn&output=embed"
              className="map-iframe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="footer-bottom">
          <p>© Todos los derechos reservados Acema ingeniería - 2022</p>
        </div>

        {/* BOTÓN WHATSAPP */}
        <div className="whatsapp-float">
          <FaWhatsapp />
        </div>

      </div>
    </footer>
  );
};

export default Footer;
