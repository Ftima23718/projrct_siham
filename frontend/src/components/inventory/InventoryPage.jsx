import React, { useState, useEffect } from 'react'
import { inventoryService } from '../../services'
import { LoadingSpinner } from '../common/LoadingSpinner'
import { ErrorAlert } from '../common/ErrorAlert'
import { formatDate } from '../../utils/formatters'
import './InventoryPage.css'

export const InventoryPage = () => {
  const [movements, setMovements] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [filter, setFilter] = useState('ALL')

  useEffect(() => {
    fetchMovements()
  }, [page, filter])

  const fetchMovements = async () => {
    setLoading(true)
    try {
      const response = await inventoryService.getMovements(page, 10)
      const filtered = filter === 'ALL' 
        ? response.content 
        : response.content.filter(m => m.type === filter)
      
      setMovements(filtered)
      setTotalPages(response.totalPages)
      setError(null)
    } catch (err) {
      setError('Erreur lors du chargement des mouvements')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="inventory-page">
      <h1>📦 Mouvements de stock</h1>
      
      {error && <ErrorAlert message={error} onClose={() => setError(null)} />}

      <div className="inventory-header">
        <div className="filter-group">
          <label>Filtrer par type :</label>
          <select value={filter} onChange={(e) => {
            setFilter(e.target.value)
            setPage(0)
          }}>
            <option value="ALL">Tous</option>
            <option value="ENTRY">Entrée</option>
            <option value="EXIT">Sortie</option>
            <option value="ADJUSTMENT">Ajustement</option>
          </select>
        </div>
        <a href="/inventory/new" className="btn-primary">
          ➕ Nouveau mouvement
        </a>
      </div>

      <div className="table-container">
        <table className="movements-table">
          <thead>
            <tr>
              <th>Produit</th>
              <th>Type</th>
              <th>Quantité</th>
              <th>Référence</th>
              <th>Date</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {movements.map(movement => (
              <tr key={movement.id} className={`type-${movement.type.toLowerCase()}`}>
                <td>{movement.productName}</td>
                <td className="type-badge">
                  {movement.type === 'ENTRY' && '➕ Entrée'}
                  {movement.type === 'EXIT' && '➖ Sortie'}
                  {movement.type === 'ADJUSTMENT' && '⚖️ Ajustement'}
                </td>
                <td>{movement.quantity}</td>
                <td>{movement.referenceNumber}</td>
                <td>{formatDate(movement.createdAt)}</td>
                <td>{movement.notes || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <button 
          onClick={() => setPage(p => Math.max(0, p - 1))}
          disabled={page === 0}
        >
          ← Précédent
        </button>
        <span>Page {page + 1} / {totalPages}</span>
        <button 
          onClick={() => setPage(p => p + 1)}
          disabled={page >= totalPages - 1}
        >
          Suivant →
        </button>
      </div>
    </div>
  )
}
