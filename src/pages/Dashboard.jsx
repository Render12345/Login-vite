export default function Dashboard({ user, onProfile, onLogout }) {
  const initials = user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)

  const menuItems = [
    { icon: '⚙️', title: 'Mi Perfil', desc: 'Edita tu información', onClick: onProfile },
  ]

  return (
    <div className="dashboard-page">
      <header className="topbar">
        <span className="topbar-brand">AppDemo<span style={{ color: 'var(--text-muted)' }}>.</span></span>
        <div className="topbar-user">
          <span className="topbar-name">{user.name}</span>
          <div className="avatar">{initials}</div>
          <button className="btn btn-ghost" style={{ width: 'auto', padding: '0.4rem 0.9rem', fontSize: '0.82rem' }} onClick={onLogout}>
            Salir
          </button>
        </div>
      </header>

      <main className="dashboard-content">
        <h1 className="welcome-heading">Hola, {user.name.split(' ')[0]}<span style={{ color: 'var(--accent)' }}>.</span></h1>
        <p className="welcome-sub">Bienvenido de vuelta. Aquí tienes tu panel principal.</p>

        <div className="info-strip">
          <div className="avatar">{initials}</div>
          <div>
            <div className="info-strip-name">{user.name}</div>
            <div className="info-strip-email">{user.email}</div>
            {user.bio && <div className="info-strip-bio">"{user.bio}"</div>}
          </div>
        </div>

        <div className="menu-grid">
          {menuItems.map((item) => (
            <button key={item.title} className="menu-card" onClick={item.onClick}>
              <div className="menu-card-icon">{item.icon}</div>
              <div className="menu-card-title">{item.title}</div>
              <div className="menu-card-desc">{item.desc}</div>
            </button>
          ))}
        </div>

        <button className="btn btn-danger" style={{ maxWidth: '200px' }} onClick={onLogout}>
          Cerrar sesión
        </button>
      </main>
    </div>
  )
}