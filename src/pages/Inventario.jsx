import { useContext } from "react";
import { VehiculosContext } from "../context/VehiculosContext";

export default function Inventario() {
  const { vehiculos } = useContext(VehiculosContext);

  return (
    <table className="table-auto border-collapse border border-gray-300 w-full text-left">
    <thead className="bg-blue-100">
        <tr>
        <th className="border border-gray-300 px-3 py-2">Marca</th>
        <th className="border border-gray-300 px-3 py-2">Modelo</th>
        <th className="border border-gray-300 px-3 py-2">Anio</th>
        <th className="border border-gray-300 px-3 py-2">Precio</th>
        <th className="border border-gray-300 px-3 py-2">Descripcion</th>
        </tr>
    </thead>
    <tbody>
        {vehiculos.map((v, i) => (
        <tr key={i} className="hover:bg-blue-50">
            <td className="border border-gray-300 px-3 py-2">{v.marca}</td>
            <td className="border border-gray-300 px-3 py-2">{v.modelo}</td>
            <td className="border border-gray-300 px-3 py-2">{v.anio}</td>
            <td className="border border-gray-300 px-3 py-2">${v.precio}</td>
            <td className="border border-gray-300 px-3 py-2">{v.descripcion}</td>
        </tr>
        ))}
    </tbody>
    </table>
  );
}
