import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Sidebar.css'

export const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true)
  const [expandedMenu, setExpandedMenu] = useState(null)

  const toggleMenu = (menu) => {
    setExpandedMenu(expandedMenu === menu ? null : menu)
  }

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <nav className="nav">
        <Link to="/dashboard" className="nav-item">
          📊 Dashboard
        </Link>

        {/* Gestion des Produits */}
        <div className="nav-group">
          <div className="nav-group-title" onClick={() => toggleMenu('products')}>
            📦 Produits
            <span className="expand-icon">{expandedMenu === 'products' ? '▼' : '▶'}</span>
          </div>
          {expandedMenu === 'products' && (
            <div className="nav-submenu">
              <Link to="/products" className="nav-subitem">
                📋 Liste des produits
              </Link>
              <Link to="/products/new" className="nav-subitem">
                ➕ Ajouter produit
              </Link>
            </div>
          )}
        </div>

        {/* Catégories */}
        <Link to="/categories" className="nav-item">
          🏷️ Catégories
        </Link>

        {/* Stock et Inventaire */}
        <Link to="/inventory" className="nav-item">
          📈 Inventaire
        </Link>

        {/* Commandes */}
        <div className="nav-group">
          <div className="nav-group-title" onClick={() => toggleMenu('orders')}>
            🛒 Commandes
            <span className="expand-icon">{expandedMenu === 'orders' ? '▼' : '▶'}</span>
          </div>
          {expandedMenu === 'orders' && (
            <div className="nav-submenu">
              <Link to="/orders" className="nav-subitem">
                📋 Liste des commandes
              </Link>
              <Link to="/orders/new" className="nav-subitem">
                ➕ Nouvelle commande
              </Link>
            </div>
          )}
        </div>

        {/* Gestion */}
        <div className="nav-group">
          <div className="nav-group-title" onClick={() => toggleMenu('management')}>
            ⚙️ Gestion
            <span className="expand-icon">{expandedMenu === 'management' ? '▼' : '▶'}</span>
          </div>
          {expandedMenu === 'management' && (
            <div className="nav-submenu">
              <Link to="/users" className="nav-subitem">
                👥 Utilisateurs
              </Link>
              <Link to="/reports" className="nav-subitem">
                📊 Rapports
              </Link>
            </div>
          )}
        </div>

        {/* Communication */}
        <Link to="/notifications" className="nav-item">
          🔔 Notifications
        </Link>

        {/* Settings */}
        <Link to="/settings" className="nav-item">
          ⚙️ Paramètres
        </Link>
      </nav>

      <button 
        className="toggle-btn"
        onClick={() => setIsOpen(!isOpen)}
        title={isOpen ? 'Réduire' : 'Développer'}
      >
        {isOpen ? '◀' : '▶'}
      </button>
    </aside>
  )
}
