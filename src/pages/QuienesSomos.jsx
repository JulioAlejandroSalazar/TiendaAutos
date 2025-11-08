import PageHeader from "../components/PageHeader";

export default function QuienesSomos() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-start p-4 sm:p-8">
      <PageHeader
        titulo="Quiénes Somos"
        info="Somos una empresa dedicada a la venta de vehículos de alta calidad con más de 10 años de experiencia en el mercado."
      />
    </div>
  );
}
