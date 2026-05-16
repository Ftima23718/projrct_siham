import React from 'react'
import { useAuth } from '../../hooks/useAuth'
import './Header.css'

export const Header = () => {
  const { user, logout } = useAuth()

  return (
    <header className="header">
      <div className="header-left">
        <h1>📦 Gestion des Produits</h1>
      </div>
      <div className="header-right">
        {user && (
          <>
            <span className="user-info">
              👤 {user.fullName || user.email}
            </span>
            <button onClick={logout} className="btn-logout">
              Déconnexion
            </button>
          </>
        )}
      </div>
    </header>
  )
}
