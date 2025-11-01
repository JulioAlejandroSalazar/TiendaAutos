import PageHeader from "../components/PageHeader";

export default function Contactanos() {
  return (
    <div className="page max-w-4xl mx-auto p-6">
      <PageHeader titulo={"Contáctanos"}/>
      <p>Puedes comunicarte con nosotros al +56 9 1234 5678 o al correo contacto@vehiculos.cl</p>

      <form className="flex flex-col gap-4 mt-4 max-w-md mx-auto">
        <input
          type="text"
          placeholder="Nombre"
          className="border p-2 rounded"
        />
        <input
          type="email"
          placeholder="Correo electrónico"
          className="border p-2 rounded"
        />
        <textarea
          placeholder="Mensaje"
          className="border p-2 rounded"
          rows="4"
        ></textarea>
        <button className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Enviar
        </button>
      </form>
    </div>
  );
}