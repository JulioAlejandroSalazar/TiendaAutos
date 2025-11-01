import PageHeader from "../components/PageHeader";

export default function Home() {
  return (
    <div className="page max-w-4xl mx-auto p-6 text-center">
      <PageHeader titulo={"Venta de Vehículos"}/>
      <p>Bienvenido a nuestro sitio de venta de autos nuevos y usados. Encuentra el vehiculo ideal para ti con facilidades de financiamiento y garantia.</p>
    </div>
  );
}
