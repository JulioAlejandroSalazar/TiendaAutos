import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import QuienesSomos from "./pages/QuienesSomos";
import Contactanos from "./pages/Contactanos";
import Inventario from "./pages/Inventario";
import AgregarVehiculo from "./pages/AgregarVehiculo";
import Navbar from "./components/Navbar";
import { VehiculosProvider } from "./context/VehiculosContext";
import "./App.css";

function App() {
  return (
    <VehiculosProvider>
      <Router>
        <div className="app-container">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quienes-somos" element={<QuienesSomos />} />
            <Route path="/contactanos" element={<Contactanos />} />
            <Route path="/inventario" element={<Inventario />} />
            <Route path="/agregar" element={<AgregarVehiculo />} />
          </Routes>
        </div>
      </Router>
    </VehiculosProvider>
  );
}

export default App;
