import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../assets/Login.css'

function Login() {

  const [user, setUser] = useState('')
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()

    if (user.trim().length > 2) {
      localStorage.setItem('trainer_current', user)
      navigate('/dashboard')
    } else {
      alert('El nombre del entrenador debe tener al menos 3 letras')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-100 via-yellow-200 to-blue-100 animate-fade">

      <div className="bg-white border-2 border-blue-500 rounded-3xl p-14 w-[450px] text-center shadow-2xl transform transition hover:scale-[1.02]">

        <h1 className="text-4xl font-extrabold text-blue-600 mb-2">
          Sistema Pokédex
        </h1>

        <p className="text-gray-600 mb-8 text-lg">
          Identifícate, entrenador
        </p>

        <form onSubmit={handleLogin} className="space-y-7">

          <input
            type="text"
            placeholder="Tu nombre (Ej. Ash)"
            onChange={(e) => setUser(e.target.value)}
            required
            className="w-full rounded-xl border border-blue-400 px-5 py-4 text-lg focus:outline-none focus:ring-4 focus:ring-yellow-300 transition"
          />

          <button
            type="submit"
            className="w-full bg-yellow-400 border border-blue-500 rounded-xl py-4 text-lg font-bold hover:bg-yellow-300 transition"
          >
            Comenzar aventura
          </button>

        </form>

      </div>

    </div>
  )
}

export default Login
