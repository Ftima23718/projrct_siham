import React, { useState, useEffect } from 'react'
import { userService } from '../../services'
import { LoadingSpinner } from '../common/LoadingSpinner'
import { ErrorAlert } from '../common/ErrorAlert'
import { formatDate } from '../../utils/formatters'
import './UsersPage.css'

export const UsersPage = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)

  useEffect(() => {
    fetchUsers()
  }, [page])

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const response = await userService.getAll(page, 10)
      setUsers(response.content)
      setTotalPages(response.totalPages)
      setError(null)
    } catch (err) {
      setError('Erreur lors du chargement des utilisateurs')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (userId, newStatus) => {
    try {
      await userService.updateStatus(userId, newStatus)
      fetchUsers()
    } catch (err) {
      setError('Erreur lors de la mise à jour')
    }
  }

  const handleRoleChange = async (userId, roleId) => {
    try {
      await userService.updateRole(userId, roleId)
      fetchUsers()
    } catch (err) {
      setError('Erreur lors de la mise à jour du rôle')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) return
    
    try {
      await userService.delete(id)
      fetchUsers()
    } catch (err) {
      setError('Erreur lors de la suppression')
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="users-page">
      <h1>👥 Gestion des utilisateurs</h1>
      
      {error && <ErrorAlert message={error} onClose={() => setError(null)} />}

      <div className="table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Email</th>
              <th>Rôle</th>
              <th>Statut</th>
              <th>Dernière connexion</th>
              <th>Créé le</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.fullName}</td>
                <td>{user.email}</td>
                <td>
                  <select 
                    value={user.roleId}
                    onChange={(e) => handleRoleChange(user.id, e.target.value)}
                    className="role-select"
                  >
                    <option value="ADMIN">Admin</option>
                    <option value="GESTIONNAIRE">Gestionnaire</option>
                    <option value="EMPLOYEE">Employé</option>
                  </select>
                </td>
                <td>
                  <select 
                    value={user.status}
                    onChange={(e) => handleStatusChange(user.id, e.target.value)}
                    className="status-select"
                  >
                    <option value="ACTIVE">Actif</option>
                    <option value="INACTIVE">Inactif</option>
                  </select>
                </td>
                <td>{user.lastLogin ? formatDate(user.lastLogin) : 'Jamais'}</td>
                <td>{formatDate(user.createdAt)}</td>
                <td className="actions">
                  <button 
                    onClick={() => handleDelete(user.id)}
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
