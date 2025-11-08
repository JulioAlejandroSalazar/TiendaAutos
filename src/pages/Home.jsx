import PageHeader from "../components/PageHeader";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-start p-4 sm:p-8">
      <PageHeader
        titulo="Venta de Vehículos"
        info="Encuentra el vehículo ideal para ti. Explora nuestro inventario, agrega nuevos vehículos o guarda tus favoritos para una posible compra."
      />
    </div>
  );
}
