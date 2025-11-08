import React from 'react';
import LayoutBase from '../components/LayoutBase';
import { useParams, useNavigate } from 'react-router-dom';
import { useVehiculos } from '../context/VehiculosContext';

const DetalleVehiculo = () => {
  const { id } = useParams();
  const { vehiculos, marcarComoPosibleCompra } = useVehiculos();
  const vehiculo = vehiculos.find(v => v.id === parseInt(id));
  const navigate = useNavigate();



  if (!vehiculo) {
    return (
      <LayoutBase titulo="Vehículo no encontrado">
        <p className="text-gray-300 text-center mt-6">El vehículo solicitado no existe.</p>
      </LayoutBase>
    );
  }

  return (
    <LayoutBase titulo={`Detalle de ${vehiculo.marca} ${vehiculo.modelo}`}>
      <div className="bg-gray-800 text-white shadow-lg rounded-2xl p-6 sm:p-8 max-w-md sm:max-w-lg mx-auto border border-gray-700">
        <div className="space-y-3 text-sm sm:text-base">
          <p><span className="text-blue-400 font-semibold">Marca:</span> {vehiculo.marca}</p>
          <p><span className="text-blue-400 font-semibold">Modelo:</span> {vehiculo.modelo}</p>
          <p><span className="text-blue-400 font-semibold">Año:</span> {vehiculo.anio}</p>
          <p><span className="text-blue-400 font-semibold">Precio:</span> ${vehiculo.precio}</p>
        </div>

        <button
            onClick={() => {
                marcarComoPosibleCompra(vehiculo);
                navigate('/inventario');
            }}
          className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 sm:py-3 rounded transition text-sm sm:text-base"
        >
          Marcar como posible compra
        </button>
      </div>
    </LayoutBase>
  );
};

export default DetalleVehiculo;
