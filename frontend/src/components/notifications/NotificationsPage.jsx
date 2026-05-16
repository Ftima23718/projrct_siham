import React, { useState, useEffect } from 'react'
import { notificationService } from '../../services'
import { LoadingSpinner } from '../common/LoadingSpinner'
import { ErrorAlert } from '../common/ErrorAlert'
import { formatDate } from '../../utils/formatters'
import './NotificationsPage.css'

export const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [userId, setUserId] = useState(null)

  useEffect(() => {
    // Get userId from auth or props
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      // For now, using a placeholder
      setUserId(1)
    }
  }, [])

  useEffect(() => {
    if (userId) {
      fetchNotifications()
    }
  }, [page, userId])

  const fetchNotifications = async () => {
    setLoading(true)
    try {
      const response = await notificationService.getByUser(userId, page, 10)
      setNotifications(response.content)
      setTotalPages(response.totalPages)
      setError(null)
    } catch (err) {
      setError('Erreur lors du chargement des notifications')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleMarkAsRead = async (id) => {
    try {
      await notificationService.markAsRead(id)
      fetchNotifications()
    } catch (err) {
      setError('Erreur lors de la mise à jour')
    }
  }

  const handleDelete = async (id) => {
    try {
      await notificationService.delete(id)
      fetchNotifications()
    } catch (err) {
      setError('Erreur lors de la suppression')
    }
  }

  if (loading) return <LoadingSpinner />

  const getNotificationIcon = (type) => {
    const icons = {
      'LOW_STOCK': '⚠️',
      'NEW_ORDER': '🛒',
      'ORDER_UPDATED': '📦',
      'PRODUCT_UPDATED': '📝',
      'SYSTEM': 'ℹ️'
    }
    return icons[type] || '🔔'
  }

  return (
    <div className="notifications-page">
      <h1>🔔 Notifications</h1>
      
      {error && <ErrorAlert message={error} onClose={() => setError(null)} />}

      <div className="notifications-list">
        {notifications.length === 0 ? (
          <div className="empty-state">
            <p>Aucune notification</p>
          </div>
        ) : (
          notifications.map(notification => (
            <div 
              key={notification.id} 
              className={`notification-item ${notification.isRead ? 'read' : 'unread'}`}
            >
              <div className="notification-icon">
                {getNotificationIcon(notification.type)}
              </div>
              <div className="notification-content">
                <p className="notification-message">
                  {notification.message}
                </p>
                <p className="notification-time">
                  {formatDate(notification.createdAt)}
                </p>
              </div>
              <div className="notification-actions">
                {!notification.isRead && (
                  <button 
                    onClick={() => handleMarkAsRead(notification.id)}
                    className="btn-read"
                    title="Marquer comme lu"
                  >
                    ✓
                  </button>
                )}
                <button 
                  onClick={() => handleDelete(notification.id)}
                  className="btn-delete"
                  title="Supprimer"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {notifications.length > 0 && (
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
      )}
    </div>
  )
}
