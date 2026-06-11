import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import api from '../api'

export default function Register() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm()
  const [serverError, setServerError] = useState(null)
  const [success, setSuccess] = useState(null)

  const onSubmit = async (data) => {
    setServerError(null)
    setSuccess(null)
    try {
      const res = await api.post('/api/register', data)
      setSuccess(res.data.message)
    } catch (err) {
      if (err?.response?.data?.error) setServerError(err.response.data.error)
      else setServerError('Falha na comunicação com o servidor')
    }
  }

  const password = watch('password')

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="form">
      <label>Nome</label>
      <input {...register('name', { required: 'Nome é obrigatório', minLength: { value: 3, message: 'Nome muito curto' } })} />
      <p className="error">{errors.name?.message}</p>

      <label>E-mail</label>
      <input {...register('email', { required: 'E-mail é obrigatório', pattern: { value: /^[^@\s]+@[^@\s]+\.[^@\s]+$/, message: 'E-mail inválido' } })} />
      <p className="error">{errors.email?.message}</p>

      <label>Senha</label>
      <input type="password" {...register('password', { required: 'Senha é obrigatória', minLength: { value: 8, message: 'Senha deve ter 8 caracteres' }, validate: v => /[0-9]/.test(v) || 'Precisa de um dígito' })} />
      <p className="error">{errors.password?.message}</p>

      <label>Confirmação de Senha</label>
      <input type="password" {...register('confirmPassword', { required: 'Confirmação é obrigatória', validate: v => v === password || 'Senhas não conferem' })} />
      <p className="error">{errors.confirmPassword?.message}</p>

      <button type="submit">Registrar</button>

      {serverError && <p className="error">{serverError}</p>}
      {success && <p className="success">{success}</p>}
    </form>
  )
}
