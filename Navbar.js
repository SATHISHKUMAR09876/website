// Navbar.js
import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <header className="nav-wrapper">
      <nav className="nav">
        <NavLink
          to="/"
          end
          className="nav-link"
        >
          Home
        </NavLink>

        <NavLink to="/about" className="nav-link">
          About
        </NavLink>

        <NavLink to="/contact" className="nav-link">
          Contact
        </NavLink>

        <NavLink to="/services" className="nav-link">
          Services
        </NavLink>
      </nav>
    </header>
  );
};

export default Navbar;