import { useState } from 'react'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'

export default function App() {
  const [view, setView] = useState('login')
  const [currentUser, setCurrentUser] = useState(null)
  const [users, setUsers] = useState([
    { name: 'Demo User', email: 'demo@correo.com', password: '123456', bio: 'Cuenta de demostración' }
  ])

  const handleLogin = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password)
    if (user) {
      setCurrentUser({ ...user })
      setView('dashboard')
      return null
    }
    return 'Correo o contraseña incorrectos'
  }

  const handleRegister = (data) => {
    const exists = users.find(u => u.email === data.email)
    if (exists) return 'Este correo ya está registrado'
    const newUser = { ...data, bio: '' }
    setUsers(prev => [...prev, newUser])
    setCurrentUser({ ...newUser })
    setView('dashboard')
    return null
  }

  const handleUpdateProfile = (data) => {
    setUsers(prev => prev.map(u => u.email === currentUser.email ? { ...u, ...data } : u))
    setCurrentUser(prev => ({ ...prev, ...data }))
    setView('dashboard')
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setView('login')
  }

  return (
    <div>
      {view === 'login' && (
        <Login onLogin={handleLogin} onGoRegister={() => setView('register')} />
      )}
      {view === 'register' && (
        <Register onRegister={handleRegister} onGoLogin={() => setView('login')} />
      )}
      {view === 'dashboard' && currentUser && (
        <Dashboard user={currentUser} onProfile={() => setView('profile')} onLogout={handleLogout} />
      )}
      {view === 'profile' && currentUser && (
        <Profile user={currentUser} onSave={handleUpdateProfile} onBack={() => setView('dashboard')} />
      )}
    </div>
  )
}