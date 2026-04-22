import { useState } from 'react'

export default function Profile({ user, onSave, onBack }) {
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    password: '',
    bio: user.bio || '',
  })
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const set = (field) => (e) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }))
    setError('')
    setSuccess(false)
  }

  const handleSave = () => {
    if (!form.name || !form.email) return setError('Nombre y correo son obligatorios')
    const updated = { name: form.name, email: form.email, bio: form.bio }
    if (form.password) {
      if (form.password.length < 6) return setError('La contraseña debe tener al menos 6 caracteres')
      updated.password = form.password
    } else {
      updated.password = user.password
    }
    onSave(updated)
  }

  const initials = form.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)

  return (
    <div className="page">
      <div className="card" style={{ maxWidth: '480px' }}>
        <button
          className="link-btn"
          style={{ fontSize: '0.82rem', marginBottom: '1.2rem', display: 'block' }}
          onClick={onBack}
        >
          ← Volver al inicio
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <div className="avatar" style={{ width: '56px', height: '56px', fontSize: '1.2rem' }}>{initials}</div>
          <div>
            <h1 className="card-title" style={{ fontSize: '1.6rem', marginBottom: 0 }}>
              Mi Perfil<span className="accent-dot">.</span>
            </h1>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Edita tu información personal</p>
          </div>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">¡Perfil actualizado correctamente!</div>}

        <div className="form-group">
          <label>Nombre completo</label>
          <input type="text" value={form.name} onChange={set('name')} />
        </div>

        <div className="form-group">
          <label>Correo electrónico</label>
          <input type="email" value={form.email} onChange={set('email')} />
        </div>

        <div className="form-group">
          <label>Biografía</label>
          <textarea
            placeholder="Cuéntanos algo sobre ti..."
            value={form.bio}
            onChange={set('bio')}
          />
        </div>

        <div className="form-group">
          <label>Nueva contraseña <span style={{ color: 'var(--text-muted)', textTransform: 'none' }}>(dejar vacío para no cambiar)</span></label>
          <input type="password" placeholder="Nueva contraseña" value={form.password} onChange={set('password')} />
        </div>

        <button className="btn btn-primary" onClick={handleSave}>
          Guardar cambios
        </button>
      </div>
    </div>
  )
}