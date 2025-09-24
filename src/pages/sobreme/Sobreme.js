import React from "react";
import { Link } from "react-router-dom";
import "./Sobreme.css";

export default function Sobreme() {
  return (
    <div className="sobreme-container">
      <div className="about image">
        {/* Imagen desde public */}
        <img src="/chicados.jpg" alt="Mila entrenando" className="sobreme-img" />
      </div>

      <div className="about text">
        <h1>Entrenamiento Personalizado</h1>
        <p>
          Soy Mila, entrenadora personal especializada en ayudarte a recuperar tu forma física y alcanzar un bienestar integral. <br /><br />
          Diseñamos juntos un plan adaptado a tu ritmo, necesidades y objetivos, asegurando resultados sostenibles. <br /><br />
          Mi enfoque combina disciplina, motivación y constancia para que logres un cuerpo fuerte, sano y equilibrado.
        </p>

        {/* Botón que lleva a la página Mila.js */}
        <Link to="/mila" className="btn">Conóceme...</Link>
      </div>
    </div>
  );
}
