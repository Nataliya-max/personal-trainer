import React, { useEffect } from "react";
import { Link } from "react-router-dom";  // <--- este es necesario
import milaText from "./data/milaText";
import "./Mila.css";


export default function Mila() {
  const data = milaText[0];
  const paragraphs = data.texto.split("\n").filter((p) => p.trim() !== "");

  // Animación fade-in
  useEffect(() => {
    const faders = document.querySelectorAll(".fade-in");
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    faders.forEach((fader) => observer.observe(fader));
  }, []);

  return (
    <>
      {/* Contenedor principal con gradiente */}
      <div className="sobreme-wrapper premium-bg">
        <div className="mila-container fade-in">
          {/* Columna izquierda: imágenes */}
          <div className="images-column">
            <div className="about mila">
              <img src={data.image} alt="Family" className="mila-img" />
            </div>
            <div className="about mila">
              <img src={data.imageDos} alt="Sport Family" className="mila-img" />
            </div>
          </div>

          {/* Columna derecha: texto */}
          <div className="mila text">
            <h3>Valores, Sueños, Objetivos...</h3>
            {paragraphs.map((p, i) => (
              <p key={i} className="fade-in">{p}</p>
            ))}
            <Link to="/services" className="action-btn fade-in">
    Servicios
  </Link>
          </div>
        </div>
      </div>
    </>
  );
}
