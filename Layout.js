// Header or Navbar component
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar-right">
      <NavLink to="/"        className="nav-item">Home</NavLink>
      <NavLink to="/about"   className="nav-item">About</NavLink>
      <NavLink to="/contact" className="nav-item">Contact</NavLink>
      <NavLink to="/services"className="nav-item">Services</NavLink>
    </nav>
  );
}

export default Navbar;