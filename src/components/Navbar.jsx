import { Link, useLocation } from "react-router-dom";
import "../Navbar.css";

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <Link className={location.pathname === "/" ? "active" : ""} to="/">Inicio</Link>
      <Link className={location.pathname === "/quienes-somos" ? "active" : ""} to="/quienes-somos">Quiénes somos</Link>
      <Link className={location.pathname === "/contactanos" ? "active" : ""} to="/contactanos">Contáctanos</Link>
    </nav>
  );
}
