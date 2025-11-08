export default function VehicleCard({ vehiculo, onClick }) {
    return (
      <div
        onClick={onClick}
        className="cursor-pointer bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition"
      >
        <h3 className="text-lg font-semibold">{vehiculo.marca} {vehiculo.modelo}</h3>
        <p>Año: {vehiculo.anio}</p>
        <p>Precio: ${vehiculo.precio}</p>
      </div>
    );
  }
  