// src/pages/services/Services.jsx
import React from "react";
import "./Services.css"; // estilos con Flexbox

export default function Services() {
  const fotos = [
    { src: "/suelo.jpg", titulo: "Cardio" },
    { src: "/boxeo.jpg", titulo: "Boxeo" },
    { src: "/cardio.jpg", titulo: "Resistencia" },
    { src: "/guerrero.jpg", titulo: "Pilates" },
    { src: "/mangym.jpg", titulo: "Fuerza" },
    { src: "/mujerpared.jpg", titulo: "Columna vertebral" },
  ];

  return (
    <div className="services-container">
      <div className="photos-flex">
        {fotos.map((foto, id) => (
          <div className="photo-card" key={id}>
            <img src={foto.src} alt={foto.titulo} />
            <p>{foto.titulo}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
