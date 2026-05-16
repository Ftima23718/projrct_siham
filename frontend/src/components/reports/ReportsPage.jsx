import React, { useState, useEffect } from 'react'
import { productService, orderService, inventoryService } from '../../services'
import { LoadingSpinner } from '../common/LoadingSpinner'
import { ErrorAlert } from '../common/ErrorAlert'
import { formatPrice } from '../../utils/formatters'
import './ReportsPage.css'

export const ReportsPage = () => {
  const [reportData, setReportData] = useState({
    products: [],
    orders: [],
    movements: []
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reportType, setReportType] = useState('products')

  useEffect(() => {
    fetchReportData()
  }, [])

  const fetchReportData = async () => {
    setLoading(true)
    try {
      const [productsRes, ordersRes, movementsRes] = await Promise.all([
        productService.getAll(0, 100),
        orderService.getAll(0, 100),
        inventoryService.getAll(0, 100)
      ])

      setReportData({
        products: productsRes.content,
        orders: ordersRes.content,
        movements: movementsRes.content
      })
      setError(null)
    } catch (err) {
      setError('Erreur lors du chargement des données')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const exportToCSV = (data, filename) => {
    if (!data || data.length === 0) {
      alert('Aucune donnée à exporter')
      return
    }

    const headers = Object.keys(data[0])
    const csv = [
      headers.join(','),
      ...data.map(row =>
        headers.map(header => {
          const value = row[header]
          return typeof value === 'string' && value.includes(',') 
            ? `"${value}"` 
            : value
        }).join(',')
      )
    ].join('\n')

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`
    link.click()
  }

  const handleExportProducts = () => {
    exportToCSV(reportData.products, 'produits')
  }

  const handleExportOrders = () => {
    exportToCSV(reportData.orders, 'commandes')
  }

  const handleExportMovements = () => {
    exportToCSV(reportData.movements, 'mouvements-stock')
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="reports-page">
      <h1>📊 Rapports et Exports</h1>
      
      {error && <ErrorAlert message={error} onClose={() => setError(null)} />}

      <div className="reports-nav">
        <button 
          className={`nav-btn ${reportType === 'products' ? 'active' : ''}`}
          onClick={() => setReportType('products')}
        >
          📦 Produits
        </button>
        <button 
          className={`nav-btn ${reportType === 'orders' ? 'active' : ''}`}
          onClick={() => setReportType('orders')}
        >
          🛒 Commandes
        </button>
        <button 
          className={`nav-btn ${reportType === 'movements' ? 'active' : ''}`}
          onClick={() => setReportType('movements')}
        >
          📈 Mouvements
        </button>
      </div>

      <div className="report-content">
        {reportType === 'products' && (
          <div className="report-section">
            <h2>Rapport des Produits</h2>
            <div className="report-stats">
              <div className="stat">
                <span className="stat-label">Total de produits :</span>
                <span className="stat-value">{reportData.products.length}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Valeur du stock :</span>
                <span className="stat-value">
                  {formatPrice(
                    reportData.products.reduce((sum, p) => 
                      sum + (parseFloat(p.price) * p.quantity), 0
                    )
                  )} €
                </span>
              </div>
            </div>
            <button onClick={handleExportProducts} className="btn-primary">
              💾 Exporter en CSV
            </button>
          </div>
        )}

        {reportType === 'orders' && (
          <div className="report-section">
            <h2>Rapport des Commandes</h2>
            <div className="report-stats">
              <div className="stat">
                <span className="stat-label">Total de commandes :</span>
                <span className="stat-value">{reportData.orders.length}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Chiffre d'affaires :</span>
                <span className="stat-value">
                  {formatPrice(
                    reportData.orders.reduce((sum, o) => 
                      sum + parseFloat(o.totalPrice), 0
                    )
                  )} €
                </span>
              </div>
            </div>
            <button onClick={handleExportOrders} className="btn-primary">
              💾 Exporter en CSV
            </button>
          </div>
        )}

        {reportType === 'movements' && (
          <div className="report-section">
            <h2>Rapport des Mouvements de Stock</h2>
            <div className="report-stats">
              <div className="stat">
                <span className="stat-label">Total de mouvements :</span>
                <span className="stat-value">{reportData.movements.length}</span>
              </div>
            </div>
            <button onClick={handleExportMovements} className="btn-primary">
              💾 Exporter en CSV
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
