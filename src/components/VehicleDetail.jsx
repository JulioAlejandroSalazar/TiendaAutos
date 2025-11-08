import { useVehicles } from "../context/VehicleContext";

export default function VehicleDetail({ vehiculo }) {
  const { marcarPosibleCompra } = useVehicles();

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-2">{vehiculo.marca} {vehiculo.modelo}</h2>
      <p>Año: {vehiculo.anio}</p>
      <p>Precio: ${vehiculo.precio}</p>
      <p>Color: {vehiculo.color}</p>
      <button
        onClick={() => marcarPosibleCompra(vehiculo.id)}
        className="bg-blue-600 text-white px-4 py-2 rounded mt-4 hover:bg-blue-700"
      >
        Marcar como posible compra
      </button>
    </div>
  );
}
