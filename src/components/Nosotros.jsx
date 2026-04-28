import React from 'react';
import '../assets/styles/Nosotros.css';

const Nosotros = () => {
  return (
    <section className="nosotros-section" id="nosotros">
      <div className="nosotros-container">
        {/* Lado Izquierdo: Texto */}
        <div className="nosotros-text-side">
          <h2 className="nosotros-title">Nosotros</h2>
          <p>
            Somos una empresa especializada en proyectos eléctricos y fotovoltaicos, 
            con sede en Medellín, Colombia. 
            Nos destacamos por nuestra capacidad para adaptarnos a las necesidades 
            específicas de cada cliente.
          </p>
          <p>
            Orientamos nuestra gestión hacia la calidad, respaldada por la certificación 
            del Sistema de Gestión de Calidad.
          </p>
        </div>

        {/* Lado Derecho: Video */}
        <div className="nosotros-video-side">
          <div className="video-box">
            <span>Video institucional</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Nosotros;