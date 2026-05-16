import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { orderService } from '../../services'
import { LoadingSpinner } from '../common/LoadingSpinner'
import { ErrorAlert } from '../common/ErrorAlert'
import { formatPrice, formatDate } from '../../utils/formatters'
import './OrderDetail.css'

export const OrderDetail = () => {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const data = await orderService.getById(id)
        setOrder(data)
      } catch (err) {
        setError('Erreur lors du chargement de la commande')
      } finally {
        setLoading(false)
      }
    }

    fetchOrder()
  }, [id])

  if (loading) return <LoadingSpinner />
  if (error) return <ErrorAlert message={error} />
  if (!order) return <div>Commande non trouvée</div>

  const statusColors = {
    'PENDING': '#FFA500',
    'CONFIRMED': '#4CAF50',
    'SHIPPED': '#2196F3',
    'DELIVERED': '#8BC34A',
    'CANCELLED': '#F44336'
  }

  return (
    <div className="order-detail">
      <div className="order-header">
        <h1>📦 Commande #{order.id}</h1>
        <span 
          className="status-badge"
          style={{ backgroundColor: statusColors[order.status] }}
        >
          {order.status}
        </span>
      </div>

      <div className="order-info">
        <div className="info-section">
          <h3>Informations générales</h3>
          <p><strong>Client :</strong> {order.userEmail}</p>
          <p><strong>Date :</strong> {formatDate(order.createdAt)}</p>
          <p><strong>Notes :</strong> {order.notes || 'Aucune'}</p>
        </div>

        <div className="info-section">
          <h3>Résumé financier</h3>
          <div className="price-summary">
            <p>
              <strong>Total :</strong>
              <span className="total-price">
                {formatPrice(order.totalPrice)} €
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="order-items">
        <h3>Articles</h3>
        <table className="items-table">
          <thead>
            <tr>
              <th>Produit</th>
              <th>Quantité</th>
              <th>Prix unitaire</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {order.items && order.items.map(item => (
              <tr key={item.id}>
                <td>{item.productName}</td>
                <td>{item.quantity}</td>
                <td>{formatPrice(item.unitPrice)} €</td>
                <td>{formatPrice(item.totalPrice)} €</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="order-actions">
        <button className="btn-primary" onClick={() => window.history.back()}>
          ← Retour
        </button>
      </div>
    </div>
  )
}
