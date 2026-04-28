// App.js
import React from 'react';
import './App.css';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Nosotros from './components/Nosotros.jsx';
import Clientes from './components/Clientes.jsx';
import Proyectos from './components/Proyectos.jsx';
import Valores from './components/Valores.jsx';
import Asesoria from './components/Asesoria.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <main>
        <Nosotros />
        <Clientes />
        <Proyectos />
        <Asesoria />
        <Valores />
        
      </main>
      <Footer />
      <a href="https://wa.me/573014577572" className="whatsapp-float">
        <img src="/icons/whatsapp.svg" alt="WhatsApp" />
      </a>
    </div>
  );
}

export default App;