import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../services/authServices'
import { getApiErrorMessage } from '../utils/apiError'

export default function RegisterPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
  })
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
    setServerError('')
  }

  const validateForm = () => {
    const nextErrors = {}
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (form.username.trim().length < 3) {
      nextErrors.username = 'El usuario debe tener minimo 3 caracteres.'
    }
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Ingresa un correo electronico valido.'
    }
    if (form.password.length < 6) {
      nextErrors.password = 'La contrasena debe tener minimo 6 caracteres.'
    }
    if (form.password !== confirmPassword) {
      nextErrors.confirmPassword = 'Las contrasenas no coinciden.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setServerError('')

    if (!validateForm()) return

    setLoading(true)
    try {
      await register({
        username: form.username.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
      })
      navigate('/login', { state: { registered: true } })
    } catch (error) {
      setServerError(getApiErrorMessage(error, 'No fue posible crear la cuenta.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-card__intro">
          <img src="/logo.jpeg" alt="Logo EFORM" />
          <span>Registro EFORM</span>
          <h1>Crea tu cuenta</h1>
          <p>Registra tus datos para consultar el catalogo y gestionar tus pedidos.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {serverError && <div className="alert alert-danger">{serverError}</div>}

          <label>
            Usuario
            <input
              name="username"
              type="text"
              className={`form-control ${errors.username ? 'is-invalid' : ''}`}
              onChange={handleChange}
              placeholder="Ej: nelsondiaz"
              value={form.username}
            />
            {errors.username && <small>{errors.username}</small>}
          </label>

          <label>
            Correo electronico
            <input
              name="email"
              type="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              onChange={handleChange}
              placeholder="correo@ejemplo.com"
              value={form.email}
            />
            {errors.email && <small>{errors.email}</small>}
          </label>

          <label>
            Contrasena
            <input
              name="password"
              className={`form-control ${errors.password ? 'is-invalid' : ''}`}
              type="password"
              onChange={handleChange}
              placeholder="Minimo 6 caracteres"
              value={form.password}
            />
            {errors.password && <small>{errors.password}</small>}
          </label>

          <label>
            Confirmar contrasena
            <input
              className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
              type="password"
              onChange={(e) => {
                setConfirmPassword(e.target.value)
                setErrors({ ...errors, confirmPassword: '' })
                setServerError('')
              }}
              placeholder="Repite tu contrasena"
              value={confirmPassword}
            />
            {errors.confirmPassword && <small>{errors.confirmPassword}</small>}
          </label>

          <button className="btn btn-primary btn-lg" disabled={loading} type="submit">
            {loading ? 'Registrando...' : 'Registrarme'}
          </button>

          <p className="auth-switch">
            Ya tienes cuenta? <Link to="/login">Inicia sesion</Link>
          </p>
        </form>
      </section>
    </main>
  )
}
