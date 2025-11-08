import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

// lazy loading de las páginas
const Home = lazy(() => import("./pages/Home"));
const Inventario = lazy(() => import("./pages/Inventario"));
const AgregarVehiculo = lazy(() => import("./pages/AgregarVehiculo"));
const PosiblesCompras = lazy(() => import("./pages/PosiblesCompras"));
const DetalleVehiculo = lazy(() => import("./pages/DetalleVehiculo"));
const QuienesSomos = lazy(() => import("./pages/QuienesSomos"));
const Contactanos = lazy(() => import("./pages/Contactanos"));

// componente de carga temporal
const Loading = () => (
  <div className="flex items-center justify-center h-screen">
    <p className="text-lg font-semibold text-gray-400 animate-pulse">
      Cargando...
    </p>
  </div>
);

const AppRoutes = () => {
  return (
    <Router>
      <Navbar />
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/inventario" element={<Inventario />} />
          <Route path="/agregar" element={<AgregarVehiculo />} />
          <Route path="/detalle/:id" element={<DetalleVehiculo />} />
          <Route path="/posibles-compras" element={<PosiblesCompras />} />
          <Route path="/quienes-somos" element={<QuienesSomos />} />
          <Route path="/contactanos" element={<Contactanos />} />
        </Routes>
      </Suspense>
    </Router>
  );
};

export default AppRoutes;
