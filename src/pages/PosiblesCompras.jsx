import React from "react";
import LayoutBase from "../components/LayoutBase";
import { useVehiculos } from "../context/VehiculosContext";

export default function PosiblesCompras() {
  const { posiblesCompras = [], quitarDePosiblesCompras } = useVehiculos();

  return (
    <LayoutBase titulo="Posibles compras">
      <div className="p-4 sm:p-6 lg:p-8 rounded-xl shadow-md bg-gray-900 text-white max-w-6xl mx-auto w-full">
        {Array.isArray(posiblesCompras) && posiblesCompras.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posiblesCompras.map((vehiculo) => (
              <article
                key={vehiculo.id ?? `${vehiculo.marca}-${vehiculo.modelo}`}
                className="bg-gray-800 p-4 sm:p-5 rounded-lg border border-gray-700 shadow transform transition hover:scale-105 duration-200"
                aria-labelledby={`veh-${vehiculo.id}`}
              >
                <h3 id={`veh-${vehiculo.id}`} className="text-lg sm:text-xl font-semibold text-blue-400 mb-2">
                  {vehiculo.marca} {vehiculo.modelo}
                </h3>

                <div className="text-sm sm:text-base text-gray-300 space-y-1">
                  <p><span className="text-blue-300 font-medium">Año:</span> {vehiculo.anio}</p>
                  <p><span className="text-blue-300 font-medium">Precio:</span> ${vehiculo.precio}</p>
                </div>

                <p className="text-gray-400 text-xs sm:text-sm mt-3 line-clamp-3">
                  {vehiculo.descripcion ?? "Sin descripción disponible."}
                </p>

                <div className="mt-4">
                  {typeof quitarDePosiblesCompras === "function" ? (
                    <button
                      onClick={() => quitarDePosiblesCompras(vehiculo)}
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-3 rounded text-sm sm:text-base transition"
                      aria-label={`Quitar ${vehiculo.marca} ${vehiculo.modelo}`}
                    >
                      Quitar (volver al inventario)
                    </button>
                  ) : (
                    <p className="text-yellow-300 text-sm">Función de contexto no disponible.</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="py-12">
            <p className="text-center text-gray-400 text-sm sm:text-base">
              No tienes vehículos marcados como posibles compras.
            </p>
          </div>
        )}
      </div>
    </LayoutBase>
  );
}
