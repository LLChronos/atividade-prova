import React, { useState } from 'react'
import Register from './components/Register'
import Login from './components/Login'

export default function App() {
  const [view, setView] = useState('register')
  return (
    <div className="container">
      <h1>Cadastro e Autenticação</h1>
      <div className="tabs">
        <button onClick={() => setView('register')}>Registrar</button>
        <button onClick={() => setView('login')}>Entrar</button>
      </div>
      <div className="panel">
        {view === 'register' ? <Register /> : <Login />}
      </div>
    </div>
  )
}
