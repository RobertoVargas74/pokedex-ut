import { useNavigate } from "react-router-dom"
import Pokedex from "./pokedex.jsx";

export default function Dashboard() {

  const navigate = useNavigate()
  const trainer = localStorage.getItem('trainer_current')

  const logout = () => {
    localStorage.removeItem('trainer_current')
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-yellow-50">

      {/* NAVBAR */}
      <header className="bg-white shadow px-10 py-4 flex justify-between items-center">

        <h1 className="font-bold text-2xl text-blue-600">
          Sistema Pokémon
        </h1>

        <div className="flex items-center gap-6">

          <button className="font-semibold text-blue-600">
            Pokédex
          </button>

          <button>
            Mapa
          </button>

          <button>
            Configuración
          </button>

          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
          >
            Salir
          </button>

        </div>

      </header>

      {/* CONTENT */}
      <main className="p-10">

        <h2 className="text-3xl font-bold mb-8 text-blue-600">
          Bienvenido {trainer}
        </h2>

        {/* STATS */}
        <div className="grid grid-cols-4 gap-6 mb-10">

          <div className="bg-white p-6 rounded-xl shadow text-center">
            <p className="text-gray-500">Capturados</p>
            <h3 className="text-3xl font-bold">30</h3>
          </div>

          <div className="bg-white p-6 rounded-xl shadow text-center">
            <p className="text-gray-500">Liberados</p>
            <h3 className="text-3xl font-bold">10</h3>
          </div>

          <div className="bg-white p-6 rounded-xl shadow text-center">
            <p className="text-gray-500">Categorías</p>
            <h3 className="text-3xl font-bold">5</h3>
          </div>

          <div className="bg-white p-6 rounded-xl shadow text-center">
            <p className="text-gray-500">Entrenador</p>
            <h3 className="text-xl font-semibold">{trainer}</h3>
          </div>

        </div>

        {/* PANELS */}
        <div className="grid grid-cols-2 gap-8">

          {/* POKEDEX */}
          <div className="bg-white rounded-xl shadow p-6">

            <Pokedex />

          </div>

          {/* MAPA */}
          <div className="bg-white rounded-xl shadow p-6">

            <h3 className="font-semibold mb-4 text-blue-600">
              Mapa
            </h3>

            <div className="border border-dashed h-64 rounded flex items-center justify-center text-gray-400">
              Mapa aquí
            </div>

          </div>

        </div>

        {/* FOOTER */}
        <p className="text-center text-sm text-gray-400 mt-10">
          Desarrollado por Roberto Vargas
        </p>

      </main>

    </div>
  )
}
