import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo-container">
        <Link to="/">
          <img src={`${process.env.PUBLIC_URL}/images/logo.png`} alt="Marvel Timeline Logo" className="logo-img" />

        </Link>
      </div>
      <div className="nav-links">
        <Link to="/">Gallery</Link>
        <Link to="/release">Ordine di Uscita</Link>
        <Link to="/chronological">Ordine Cronologico</Link>
        <Link to="/series">Serie TV</Link>
      </div>
    </nav>
  );
};

export default Navbar;
