import { useState } from 'react'

export default function Login({ onLogin, onGoRegister }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = () => {
    if (!email || !password) return setError('Completa todos los campos')
    const err = onLogin(email, password)
    if (err) setError(err)
  }

  return (
    <div className="page">
      <div className="card">
        <h1 className="card-title">Bienvenido<span className="accent-dot">.</span></h1>
        <p className="card-subtitle">Inicia sesión para continuar</p>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="form-group">
          <label>Correo electrónico</label>
          <input
            type="email"
            placeholder="tu@correo.com"
            value={email}
            onChange={e => { setEmail(e.target.value); setError('') }}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          />
        </div>

        <div className="form-group">
          <label>Contraseña</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={e => { setPassword(e.target.value); setError('') }}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          />
        </div>

        <button className="btn btn-primary" onClick={handleSubmit}>
          Iniciar sesión
        </button>

        <div className="link-row">
          ¿No tienes cuenta?{' '}
          <button className="link-btn" onClick={onGoRegister}>Regístrate</button>
        </div>

        <hr className="divider" />
        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'center' }}>
          Demo: <strong style={{ color: 'var(--accent)' }}>demo@correo.com</strong> / <strong style={{ color: 'var(--accent)' }}>123456</strong>
        </p>
      </div>
    </div>
  )
}