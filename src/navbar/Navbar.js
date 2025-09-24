import React, { useState } from 'react';
import { NavLink } from "react-router-dom";
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className={`logo ${menuOpen ? 'logo-center' : ''}`}>
          <h2>MILA entrenadora personal</h2>
        </div>

        <ul className={menuOpen ? "nav-links active" : "nav-links"}>
  <li>
    <NavLink 
      to="/" 
      className={({ isActive }) => isActive ? "active-link" : ""}
      onClick={() => setMenuOpen(false)}
    >
      Home
    </NavLink>
  </li>
  <li>
    <NavLink 
      to="/sobreme" 
      className={({ isActive }) => isActive ? "active-link" : ""}
      onClick={() => setMenuOpen(false)}
    >
      Sobre me
    </NavLink>
  </li>
  <li>
    <NavLink 
      to="/services" 
      className={({ isActive }) => isActive ? "active-link" : ""}
      onClick={() => setMenuOpen(false)}
    >
      Servicios
    </NavLink>
  </li>
  <li>
    <NavLink 
      to="/blog" 
      className={({ isActive }) => isActive ? "active-link" : ""}
      onClick={() => setMenuOpen(false)}
    >
      Blog
    </NavLink>
  </li>
  <li>
    <NavLink 
      to="/contacto" 
      className={({ isActive }) => isActive ? "active-link" : ""}
      onClick={() => setMenuOpen(false)}
    >
      Contacto
    </NavLink>
  </li>
</ul>


        <div className={`hamburger ${menuOpen ? 'toggle' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
}
