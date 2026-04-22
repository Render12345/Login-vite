import { useState } from 'react'

export default function Register({ onRegister, onGoLogin }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')

  const set = (field) => (e) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }))
    setError('')
  }

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.password || !form.confirm)
      return setError('Completa todos los campos')
    if (form.password.length < 6)
      return setError('La contraseña debe tener al menos 6 caracteres')
    if (form.password !== form.confirm)
      return setError('Las contraseñas no coinciden')

    const err = onRegister({ name: form.name, email: form.email, password: form.password })
    if (err) setError(err)
  }

  return (
    <div className="page">
      <div className="card">
        <h1 className="card-title">Crear cuenta<span className="accent-dot">.</span></h1>
        <p className="card-subtitle">Regístrate para acceder a la plataforma</p>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="form-group">
          <label>Nombre completo</label>
          <input type="text" placeholder="Juan García" value={form.name} onChange={set('name')} />
        </div>

        <div className="form-group">
          <label>Correo electrónico</label>
          <input type="email" placeholder="tu@correo.com" value={form.email} onChange={set('email')} />
        </div>

        <div className="form-group">
          <label>Contraseña</label>
          <input type="password" placeholder="Mín. 6 caracteres" value={form.password} onChange={set('password')} />
        </div>

        <div className="form-group">
          <label>Confirmar contraseña</label>
          <input
            type="password"
            placeholder="Repite tu contraseña"
            value={form.confirm}
            onChange={set('confirm')}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          />
        </div>

        <button className="btn btn-primary" onClick={handleSubmit}>
          Crear cuenta
        </button>

        <div className="link-row">
          ¿Ya tienes cuenta?{' '}
          <button className="link-btn" onClick={onGoLogin}>Inicia sesión</button>
        </div>
      </div>
    </div>
  )
}