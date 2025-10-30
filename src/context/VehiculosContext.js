import { createContext, useState } from "react";

export const VehiculosContext = createContext();

export const VehiculosProvider = ({ children }) => {
  const [vehiculos, setVehiculos] = useState([
    {
      marca: "Toyota",
      modelo: "Corolla",
      precio: 15000,
      anio: 2020,
      descripcion: "Sedan economico y confiable"
    },
    {
      marca: "Ford",
      modelo: "Mustang",
      precio: 35000,
      anio: 2021,
      descripcion: "Deportivo potente"
    }
  ]);

  const agregarVehiculo = (vehiculo) => {
    setVehiculos([...vehiculos, vehiculo]);
  };

  return (
    <VehiculosContext.Provider value={{ vehiculos, agregarVehiculo }}>
      {children}
    </VehiculosContext.Provider>
  );
};
