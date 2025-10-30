import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between">
          <div className="flex space-x-4">
            <Link className="font-bold text-xl py-4 block" to="/">Tienda Autos</Link>
            <div className="hidden md:flex space-x-4">
              <Link className={`py-4 px-2 ${location.pathname === "/" ? "border-b-2 border-white" : ""}`} to="/">Inicio</Link>
              <Link className={`py-4 px-2 ${location.pathname === "/quienes-somos" ? "border-b-2 border-white" : ""}`} to="/quienes-somos">Quiénes somos</Link>
              <Link className={`py-4 px-2 ${location.pathname === "/contactanos" ? "border-b-2 border-white" : ""}`} to="/contactanos">Contáctanos</Link>
              <Link className={`py-4 px-2 ${location.pathname === "/inventario" ? "border-b-2 border-white" : ""}`} to="/inventario">Inventario</Link>
              <Link className={`py-4 px-2 ${location.pathname === "/agregar" ? "border-b-2 border-white" : ""}`} to="/agregar">Agregar Vehículo</Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
