import React, { useState, useEffect } from 'react'
import { orderService } from '../../services'
import { LoadingSpinner } from '../common/LoadingSpinner'
import { ErrorAlert } from '../common/ErrorAlert'
import { formatDate, formatPrice } from '../../utils/formatters'
import './OrdersPage.css'

export const OrdersPage = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [statusFilter, setStatusFilter] = useState('ALL')

  useEffect(() => {
    fetchOrders()
  }, [page, statusFilter])

  const fetchOrders = async () => {
    setLoading(true)
    try {
      let response
      if (statusFilter === 'ALL') {
        response = await orderService.getAll(page, 10)
      } else {
        response = await orderService.getByStatus(statusFilter, page, 10)
      }
      setOrders(response.content)
      setTotalPages(response.totalPages)
      setError(null)
    } catch (err) {
      setError('Erreur lors du chargement des commandes')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await orderService.updateStatus(orderId, newStatus)
      fetchOrders()
    } catch (err) {
      setError('Erreur lors de la mise à jour du statut')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette commande ?')) return
    
    try {
      await orderService.delete(id)
      fetchOrders()
    } catch (err) {
      setError('Erreur lors de la suppression')
    }
  }

  if (loading) return <LoadingSpinner />

  const statusColors = {
    'PENDING': '#FFA500',
    'CONFIRMED': '#4CAF50',
    'SHIPPED': '#2196F3',
    'DELIVERED': '#8BC34A',
    'CANCELLED': '#F44336'
  }

  return (
    <div className="orders-page">
      <h1>📋 Commandes</h1>
      
      {error && <ErrorAlert message={error} onClose={() => setError(null)} />}

      <div className="orders-header">
        <div className="filter-group">
          <label>Filtrer par statut :</label>
          <select value={statusFilter} onChange={(e) => {
            setStatusFilter(e.target.value)
            setPage(0)
          }}>
            <option value="ALL">Tous les statuts</option>
            <option value="PENDING">En attente</option>
            <option value="CONFIRMED">Confirmé</option>
            <option value="SHIPPED">Expédié</option>
            <option value="DELIVERED">Livré</option>
            <option value="CANCELLED">Annulé</option>
          </select>
        </div>
      </div>

      <div className="table-container">
        <table className="orders-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Client</th>
              <th>Total</th>
              <th>Statut</th>
              <th>Nbre articles</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id}>
                <td>#{order.id}</td>
                <td>{order.userEmail}</td>
                <td>{formatPrice(order.totalPrice)} €</td>
                <td>
                  <select 
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    className="status-select"
                    style={{ borderColor: statusColors[order.status] }}
                  >
                    <option value="PENDING">En attente</option>
                    <option value="CONFIRMED">Confirmé</option>
                    <option value="SHIPPED">Expédié</option>
                    <option value="DELIVERED">Livré</option>
                    <option value="CANCELLED">Annulé</option>
                  </select>
                </td>
                <td>{order.items?.length || 0}</td>
                <td>{formatDate(order.createdAt)}</td>
                <td className="actions">
                  <a href={`/orders/${order.id}`} className="btn-view">👁️</a>
                  <button 
                    onClick={() => handleDelete(order.id)}
                    className="btn-delete"
                  >
                    🗑️
                  </button>
                </td>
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
