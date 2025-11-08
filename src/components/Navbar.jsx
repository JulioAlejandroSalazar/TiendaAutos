import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navStyle = ({ isActive }) =>
    `block px-4 py-2 rounded transition ${
      isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-blue-100"
    }`;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        {/* logo */}
        <Link to="/" className="text-2xl font-bold text-blue-700">
          Tienda Autos
        </Link>

        {/* botón menú móvil */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
        >
          {open ? (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>

        {/* enlaces (desktop) */}
        <div className="hidden md:flex gap-4">
          <NavLink to="/" className={navStyle}>
            Inicio
          </NavLink>
          <NavLink to="/inventario" className={navStyle}>
            Inventario
          </NavLink>
          <NavLink to="/agregar" className={navStyle}>
            Agregar
          </NavLink>
          <NavLink to="/posibles-compras" className={navStyle}>
            Posibles compras
          </NavLink>
          <NavLink to="/quienes-somos" className={navStyle}>
            Quiénes somos
          </NavLink>
          <NavLink to="/contactanos" className={navStyle}>
            Contáctanos
          </NavLink>
        </div>
      </div>

      {/* menú desplegable móvil */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="flex flex-col px-6 py-2 space-y-1">
            <NavLink to="/" className={navStyle} onClick={() => setOpen(false)}>
              Inicio
            </NavLink>
            <NavLink
              to="/inventario"
              className={navStyle}
              onClick={() => setOpen(false)}
            >
              Inventario
            </NavLink>
            <NavLink
              to="/agregar"
              className={navStyle}
              onClick={() => setOpen(false)}
            >
              Agregar
            </NavLink>
            <NavLink
              to="/posibles-compras"
              className={navStyle}
              onClick={() => setOpen(false)}
            >
              Posibles compras
            </NavLink>
            <NavLink
              to="/quienes-somos"
              className={navStyle}
              onClick={() => setOpen(false)}
            >
              Quiénes somos
            </NavLink>
            <NavLink
              to="/contactanos"
              className={navStyle}
              onClick={() => setOpen(false)}
            >
              Contáctanos
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
}
