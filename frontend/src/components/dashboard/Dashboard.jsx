import React, { useState, useEffect } from 'react'
import { productService, categoryService } from '../../services'
import { LoadingSpinner } from '../common/LoadingSpinner'
import { ErrorAlert } from '../common/ErrorAlert'
import './Dashboard.css'

export const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCategories: 0,
    lowStockProducts: 0,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [productsResponse, categoriesResponse, lowStockResponse] = await Promise.all([
          productService.getAll(0, 1),
          categoryService.getAll(),
          productService.getLowStock(0, 1)
        ])

        setStats({
          totalProducts: productsResponse.totalElements || 0,
          totalCategories: categoriesResponse.length || 0,
          lowStockProducts: lowStockResponse.totalElements || 0,
        })
      } catch (err) {
        setError('Erreur lors du chargement des statistiques')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  if (loading) return <LoadingSpinner />

  return (
    <div className="dashboard">
      <h1>📊 Tableau de bord</h1>
      
      {error && <ErrorAlert message={error} />}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-content">
            <h3>Produits</h3>
            <p className="stat-number">{stats.totalProducts}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🏷️</div>
          <div className="stat-content">
            <h3>Catégories</h3>
            <p className="stat-number">{stats.totalCategories}</p>
          </div>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">⚠️</div>
          <div className="stat-content">
            <h3>Stock faible</h3>
            <p className="stat-number">{stats.lowStockProducts}</p>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Actions rapides</h2>
        <div className="actions-grid">
          <a href="/products" className="action-btn">
            ➕ Ajouter produit
          </a>
          <a href="/categories" className="action-btn">
            ➕ Ajouter catégorie
          </a>
          <a href="/inventory" className="action-btn">
            📈 Mouvements stock
          </a>
        </div>
      </div>
    </div>
  )
}
