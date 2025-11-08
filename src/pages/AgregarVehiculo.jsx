import { useState } from "react";
import { useVehiculos } from "../context/VehiculosContext";
import LayoutBase from "../components/LayoutBase";

export default function AgregarVehiculo() {
  const { agregarVehiculo } = useVehiculos();
  const [form, setForm] = useState({
    marca: "",
    modelo: "",
    anio: "",
    precio: "",
    descripcion: "",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    agregarVehiculo({
      ...form,
      anio: parseInt(form.anio),
      precio: parseFloat(form.precio),
    });
    setForm({ marca: "", modelo: "", anio: "", precio: "", descripcion: "" });
  };

  return (
    <LayoutBase titulo="Agregar Vehículo">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 bg-gray-900 text-white p-4 sm:p-6 rounded-lg shadow-lg max-w-md sm:max-w-lg mx-auto w-full"
      >
        {["marca", "modelo", "anio", "precio"].map((field) => (
          <input
            key={field}
            name={field}
            type={field === "anio" || field === "precio" ? "number" : "text"}
            value={form[field]}
            onChange={handleChange}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            className="bg-gray-800 border border-gray-700 p-2 sm:p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
          />
        ))}

        <textarea
          name="descripcion"
          value={form.descripcion}
          onChange={handleChange}
          placeholder="Descripción"
          rows="3"
          className="bg-gray-800 border border-gray-700 p-2 sm:p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 sm:py-3 rounded transition text-sm sm:text-base"
        >
          Agregar Vehículo
        </button>
      </form>
    </LayoutBase>
  );
}
