import React from "react";

export default function LayoutBase({ titulo, children }) {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {titulo && (
          <header className="mb-6">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-400">{titulo}</h1>
            <div className="hidden sm:block mt-2 border-b border-gray-700"></div>
          </header>
        )}

        <main>{children}</main>
      </div>
    </div>
  );
}
