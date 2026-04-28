import React from 'react';
import '../assets/styles/Proyectos.css';

// IMPORTA IMÁGENES
import proyecto1 from '../assets/images/proyectos/proyecto1.jpg';
import proyecto2 from '../assets/images/proyectos/proyecto2.jpg';
import proyecto3 from '../assets/images/proyectos/proyecto3.jpg';

const Proyectos = () => {

  const proyectos = [
    {
      id: 1,
      nombre: "Granja solar",
      subnombre: "La Rubiela 0,9 MW",
      imagen: proyecto1
    },
    {
      id: 2,
      nombre: "Granja solar",
      subnombre: "San Pelayo 0,99 MW",
      imagen: proyecto2
    },
    {
      id: 3,
      nombre: "Granja solar",
      subnombre: "Piedras 1 y 2 0,9 MW",
      imagen: proyecto3
    }
  ];

  return (
    <section id="proyectos" className="proyectos-section">

      <div className="proyectos-container">

        <h2 className="proyectos-header">
          Proyectos destacados
        </h2>

        <div className="proyectos-grid">
          {proyectos.map((proyecto) => (
            <div key={proyecto.id} className="proyecto-card">

              <div className="proyecto-img-wrapper">
                <img src={proyecto.imagen} alt={proyecto.subnombre} />
              </div>

              <div className="proyecto-info">
                <h3>{proyecto.nombre}</h3>
                <p>{proyecto.subnombre}</p>
              </div>

            </div>
          ))}
        </div>

      </div>

    </section>
  );
};

export default Proyectos;
