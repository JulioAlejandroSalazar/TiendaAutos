// PageHeader: título + descripción (para páginas como Inicio, Quienes somos, Contactanos)

export default function PageHeader({ titulo, info }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white text-center p-6">
      <h1 className="text-4xl font-bold text-blue-400 mb-4">
        {titulo}
      </h1>
      {info && (
        <p className="text-gray-300 mb-6 max-w-lg">
          {info}
        </p>
      )}
    </div>
  );
}
