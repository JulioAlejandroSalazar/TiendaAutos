import { useVehiculos } from "../context/VehiculosContext";

export default function FilterBar() {
  const { filtrarVehiculos } = useVehiculos();

  const handleChange = (e) => {
    filtrarVehiculos("marca", e.target.value);
  };

  return (
    <div className="flex gap-2 mb-6 justify-center">
      <select
        onChange={handleChange}
        className="border border-gray-300 rounded p-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Todas las marcas</option>
        <option value="Toyota">Toyota</option>
        <option value="Ford">Ford</option>
        <option value="Chevrolet">Chevrolet</option>
      </select>
    </div>
  );
}
