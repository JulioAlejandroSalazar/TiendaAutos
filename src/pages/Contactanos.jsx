import PageHeader from "../components/PageHeader";

export default function Contactanos() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-4 sm:p-8">
      <PageHeader
        titulo="Contáctanos"
        info="Ponte en contacto con nosotros para resolver tus dudas o recibir más información."
      />

      <p className="mt-6 text-base sm:text-lg text-gray-200 text-center max-w-lg">
        Puedes comunicarte con nosotros al{" "}
        <span className="font-semibold">+56 9 1234 5678</span> o al correo{" "}
        <span className="font-semibold">contacto@vehiculos.cl</span>
      </p>

      <form className="flex flex-col gap-4 mt-8 w-full max-w-md bg-gray-800 p-4 sm:p-6 rounded-lg shadow-md">
        <input
          type="text"
          placeholder="Nombre"
          className="border border-gray-700 bg-gray-900 text-white p-2 sm:p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="email"
          placeholder="Correo electrónico"
          className="border border-gray-700 bg-gray-900 text-white p-2 sm:p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          placeholder="Mensaje"
          className="border border-gray-700 bg-gray-900 text-white p-2 sm:p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows="4"
        ></textarea>
        <button className="bg-blue-600 text-white py-2 sm:py-3 rounded hover:bg-blue-700 transition text-sm sm:text-base">
          Enviar
        </button>
      </form>
    </div>
  );
}
