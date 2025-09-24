import React from 'react';
import './Home.css';

export default function Home() {
  return (
    <div className="home-hero">
      <img src="portada.jpg" alt="portada" className="hero-img" />
      <div className="hero-text">
        <h2 className="typing">¡Me alegro de verte por aqui!</h2>
        <h2 className="typing delay1">Soy tu entrenadora personal</h2>
        <h2 className="typing delay2">Transforma tu vida hoy</h2>
      </div>
    </div>
  );
}
