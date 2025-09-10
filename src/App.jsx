import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">
          🚀 Tailwind funcionando!
        </h1>
        <p className="text-gray-700">
          Si ves este texto con estilos, Tailwind está instalado correctamente.
        </p>
        <button className="mt-6 px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg shadow-md transition">
          Probar Botón
        </button>
      </div>
    </div>
  );
}

export default App;
