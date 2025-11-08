import React, { createContext, useContext, useState } from 'react';

const VehiculosContext = createContext();

export const VehiculosProvider = ({ children }) => {
  const [vehiculos, setVehiculos] = useState([
    { id: 1, marca: 'Toyota', modelo: 'Corolla', anio: 2020, precio: 12000000 },
    { id: 2, marca: 'Honda', modelo: 'Civic', anio: 2019, precio: 11000000 },
    { id: 3, marca: 'Ford', modelo: 'Focus', anio: 2021, precio: 13500000 },
    { id: 4, marca: 'Chevrolet', modelo: 'Sail', anio: 2018, precio: 8500000 },
  ]);

  const [posiblesCompras, setPosiblesCompras] = useState([]);

  // agregar un nuevo vehículo
  const agregarVehiculo = (vehiculo) => {
    const nuevoVehiculo = { ...vehiculo, id: vehiculos.length + 1 };
    setVehiculos((prev) => [...prev, nuevoVehiculo]);
  };

  // marcar un vehículo como posible compra
  const marcarComoPosibleCompra = (vehiculo) => {
    // si ya está en posibles compras, no hacer nada
    const yaExiste = posiblesCompras.some((v) => v.id === vehiculo.id);
    if (!yaExiste) {
      setPosiblesCompras((prev) => [...prev, vehiculo]);
      // eliminarlo del inventario
      setVehiculos((prev) => prev.filter((v) => v.id !== vehiculo.id));
    }
  };

  // desmarcar y volver a agregar al inventario
  const quitarDePosiblesCompras = (vehiculo) => {
    setPosiblesCompras((prev) => prev.filter((v) => v.id !== vehiculo.id));
    setVehiculos((prev) => [...prev, vehiculo]);
  };

  return (
    <VehiculosContext.Provider
      value={{
        vehiculos,
        posiblesCompras,
        agregarVehiculo,
        marcarComoPosibleCompra,
        quitarDePosiblesCompras,
      }}
    >
      {children}
    </VehiculosContext.Provider>
  );
};

export const useVehiculos = () => useContext(VehiculosContext);
