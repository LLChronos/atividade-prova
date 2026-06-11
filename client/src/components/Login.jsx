import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import api from '../api'

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const [serverError, setServerError] = useState(null)
  const [user, setUser] = useState(null)

  const onSubmit = async (data) => {
    setServerError(null)
    setUser(null)
    try {
      const res = await api.post('/api/login', data)
      setUser(res.data)
    } catch (err) {
      if (err?.response?.data?.error) setServerError(err.response.data.error)
      else setServerError('Falha na comunicação com o servidor')
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="form">
        <label>E-mail</label>
        <input {...register('email', { required: 'E-mail é obrigatório' })} />
        <p className="error">{errors.email?.message}</p>

        <label>Senha</label>
        <input type="password" {...register('password', { required: 'Senha é obrigatória' })} />
        <p className="error">{errors.password?.message}</p>

        <button type="submit">Entrar</button>
      </form>

      {serverError && <p className="error">{serverError}</p>}
      {user && (
        <div className="success">
          <p>Bem-vindo, {user.name}!</p>
          <p>{user.email}</p>
        </div>
      )}
    </div>
  )
}
