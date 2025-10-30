import { useState, useContext } from "react";
import { VehiculosContext } from "../context/VehiculosContext";

export default function AgregarVehiculo() {
  const { agregarVehiculo } = useContext(VehiculosContext);
  const [form, setForm] = useState({
    marca: "",
    modelo: "",
    anio: "",
    precio: "",
    descripcion: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    agregarVehiculo({ ...form, anio: parseInt(form.anio), precio: parseFloat(form.precio) });
    setForm({ marca: "", modelo: "", anio: "", precio: "", descripcion: "" });
  };

  return (
    <div className="page min-h-screen flex items-center justify-center">
      <form 
        onSubmit={handleSubmit} 
        className="flex flex-col gap-4 bg-white text-black p-6 rounded shadow-md max-w-md w-full"
      >
        <input 
          name="marca" 
          value={form.marca} 
          onChange={handleChange} 
          placeholder="Marca" 
          className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400" 
        />
        <input 
          name="modelo" 
          value={form.modelo} 
          onChange={handleChange} 
          placeholder="Modelo" 
          className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400" 
        />
        <input 
          type="number" 
          name="anio" 
          value={form.anio} 
          onChange={handleChange} 
          placeholder="Anio" 
          className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400" 
        />
        <input 
          type="number" 
          name="precio" 
          value={form.precio} 
          onChange={handleChange} 
          placeholder="Precio" 
          className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400" 
        />
        <textarea 
          name="descripcion" 
          value={form.descripcion} 
          onChange={handleChange} 
          placeholder="Descripcion" 
          className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400" 
        />
        <button 
          type="submit" 
          className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
        >
          Agregar Vehiculo
        </button>
      </form>
    </div>
  );
}
