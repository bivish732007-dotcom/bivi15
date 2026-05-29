import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import ProtectedView from './components/ProtectedView'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'

function App() {
  const [user, setUser] = useState(null)
  const [authView, setAuthView] = useState('login') // 'login' | 'register'

  const handleLogin = (userData) => {
    setUser(userData)
  }

  const handleLogout = () => {
    setUser(null)
    setAuthView('login')
  }

  return (
    <div className="app-root">
      <Navbar user={user} onLogout={handleLogout} />

      {!user ? (
        <main className="app-main">
          {authView === 'login' ? (
            <Login
              switchToRegister={() => setAuthView('register')}
              onLogin={handleLogin}
            />
          ) : (
            <Register
              switchToLogin={() => setAuthView('login')}
              onRegister={handleLogin}
            />
          )}
        </main>
      ) : (
        <ProtectedView>
          <Dashboard user={user} />
        </ProtectedView>
      )}

      <footer className="app-footer">
        HealthSync · React Frontend with Login / Register · Ready for MERN backend.
      </footer>
    </div>
  )
}

export default App