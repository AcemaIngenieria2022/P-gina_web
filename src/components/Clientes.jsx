import React from 'react';
import '../assets/styles/Clientes.css';

// IMPORTA LOS LOGOS CORRECTAMENTE
import erco from '../assets/images/clientes/erco.png';
import sun from '../assets/images/clientes/sun.png';
import urra from '../assets/images/clientes/urra.png';

const Clientes = () => {

  const clientes = [
    { name: 'ERCO', logo: erco },
    { name: 'Suncolombia', logo: sun },
    { name: 'URRÁ', logo: urra }
  ];

  return (
    <section className="clientes-section">

      <h2 className="clientes-title">
        Nuestros clientes
      </h2>

      <div className="logos-container">
        {clientes.map((cliente, index) => (
          <div key={index} className="logo-item">
            <img src={cliente.logo} alt={cliente.name} />
          </div>
        ))}
      </div>

    </section>
  );
};

export default Clientes;
