import React from 'react'; 
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './navbar/Navbar';
import Home from './pages/home/Home';
import Sobreme from './pages/sobreme/Sobreme';
import Mila from './pages/sobreme/Mila';
import Services from './pages/services/Services';
import Blog from './pages/blog/Blog';
import Contacto from './pages/contacto/Contacto';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobreme" element={<Sobreme />} />
        <Route path="/mila" element={<Mila />} />        {/* <-- Nueva ruta */}
        <Route path="/services" element={<Services />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
    </Router>
  );
}

export default App;
