import { useState } from "react";
import { useVehiculos } from "../context/VehiculosContext";
import PageHeader from "../components/PageHeader";
import { Link } from "react-router-dom";

export default function Inventario() {
  const { vehiculos } = useVehiculos();
  const [filtro, setFiltro] = useState("");
  const [valor, setValor] = useState("");

  const vehiculosFiltrados = vehiculos.filter((v) => {
    if (!filtro || !valor) return true;
    const val = valor.toLowerCase();
    if (filtro === "marca") return v.marca.toLowerCase().includes(val);
    if (filtro === "anio") return v.anio.toString().includes(val);
    if (filtro === "precio") return v.precio.toString().includes(val);
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-8">
      <PageHeader titulo="Inventario de vehículos" info="Consulta los vehículos disponibles y filtra por categoría." />

      <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mb-6">
        <select
          className="bg-gray-800 border border-gray-700 p-2 sm:p-3 rounded text-sm sm:text-base"
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
        >
          <option value="">Filtrar por...</option>
          <option value="marca">Marca</option>
          <option value="anio">Año</option>
          <option value="precio">Precio</option>
        </select>
        <input
          type="text"
          placeholder="Ingrese valor"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          className="bg-gray-800 border border-gray-700 p-2 sm:p-3 rounded text-sm sm:text-base text-white w-full sm:w-auto"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="table-auto border-collapse border border-gray-700 w-full text-left bg-gray-800 text-sm sm:text-base">
          <thead className="bg-gray-700">
            <tr>
              <th className="border border-gray-600 px-3 py-2">Marca</th>
              <th className="border border-gray-600 px-3 py-2">Modelo</th>
              <th className="border border-gray-600 px-3 py-2">Año</th>
              <th className="border border-gray-600 px-3 py-2">Precio</th>
              <th className="border border-gray-600 px-3 py-2">Acción</th>
            </tr>
          </thead>
          <tbody>
            {vehiculosFiltrados.map((v) => (
              <tr key={v.id} className="hover:bg-gray-700 transition">
                <td className="border border-gray-700 px-3 py-2">{v.marca}</td>
                <td className="border border-gray-700 px-3 py-2">{v.modelo}</td>
                <td className="border border-gray-700 px-3 py-2">{v.anio}</td>
                <td className="border border-gray-700 px-3 py-2">${v.precio}</td>
                <td className="border border-gray-700 px-3 py-2 text-center">
                  <Link
                    to={`/detalle/${v.id}`}
                    className="text-blue-400 hover:text-blue-300 underline"
                  >
                    Ver detalle
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
