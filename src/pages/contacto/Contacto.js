import React, { useState } from "react";
import "./Contacto.css";
import { FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";

const Contacto = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    mensaje: "",
    observaciones: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("¡Formulario enviado con éxito!");
    setFormData({
      nombre: "",
      email: "",
      mensaje: "",
      observaciones: "",
    });
  };

  return (
    <div className="contact-form-background">
      <div className="contact-form-container">
        <h2>Formulario de Contacto</h2>
        <form onSubmit={handleSubmit} className="contact-form">
          <input
            type="text"
            name="nombre"
            placeholder="Nombre completo"
            value={formData.nombre}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Correo electrónico"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="mensaje"
            placeholder="Mensaje"
            rows="5"
            value={formData.mensaje}
            onChange={handleChange}
            required
          ></textarea>
          <textarea
            name="observaciones"
            placeholder="Observaciones..."
            rows="3"
            value={formData.observaciones}
            onChange={handleChange}
          ></textarea>
          <button type="submit">Enviar</button>
        </form>

        <div className="social-links">
          <a
            href="https://www.instagram.com/tu_usuario"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram size={24} />
          </a>
          <a
            href="https://www.facebook.com/tu_usuario"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebookF size={24} />
          </a>
          <a
            href="https://www.twitter.com/tu_usuario"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaTwitter size={24} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contacto;
