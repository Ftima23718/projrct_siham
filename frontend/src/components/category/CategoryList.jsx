import React, { useState, useEffect } from 'react'
import { categoryService } from '../../services'
import { LoadingSpinner } from '../common/LoadingSpinner'
import { ErrorAlert } from '../common/ErrorAlert'
import './CategoryList.css'

export const CategoryList = () => {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [newName, setNewName] = useState('')

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    setLoading(true)
    try {
      const response = await categoryService.getAll()
      setCategories(response)
      setError(null)
    } catch (err) {
      setError('Erreur lors du chargement des catégories')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Êtes-vous sûr ?')) return
    
    try {
      await categoryService.delete(id)
      fetchCategories()
    } catch (err) {
      setError('Erreur lors de la suppression')
    }
  }

  const handleUpdate = async (id) => {
    if (!newName.trim()) {
      setError('Le nom ne peut pas être vide')
      return
    }

    try {
      await categoryService.update(id, { name: newName })
      setEditingId(null)
      setNewName('')
      fetchCategories()
    } catch (err) {
      setError('Erreur lors de la modification')
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="category-list">
      <h1>🏷️ Catégories</h1>
      
      {error && <ErrorAlert message={error} onClose={() => setError(null)} />}

      <button className="btn-primary" onClick={() => setEditingId('new')}>
        ➕ Nouvelle catégorie
      </button>

      {editingId === 'new' && (
        <div className="add-category">
          <input
            type="text"
            placeholder="Nom de la catégorie"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <button 
            onClick={() => {
              categoryService.create({ name: newName })
                .then(() => {
                  setEditingId(null)
                  setNewName('')
                  fetchCategories()
                })
                .catch(err => setError('Erreur lors de la création'))
            }}
            className="btn-success"
          >
            ✓ Ajouter
          </button>
          <button 
            onClick={() => {
              setEditingId(null)
              setNewName('')
            }}
            className="btn-cancel"
          >
            ✗ Annuler
          </button>
        </div>
      )}

      <div className="categories-grid">
        {categories.map(category => (
          <div key={category.id} className="category-card">
            {editingId === category.id ? (
              <div className="edit-form">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  autoFocus
                />
                <div className="edit-actions">
                  <button 
                    onClick={() => handleUpdate(category.id)}
                    className="btn-success"
                  >
                    ✓
                  </button>
                  <button 
                    onClick={() => {
                      setEditingId(null)
                      setNewName('')
                    }}
                    className="btn-cancel"
                  >
                    ✗
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h3>{category.name}</h3>
                <div className="card-actions">
                  <button
                    onClick={() => {
                      setEditingId(category.id)
                      setNewName(category.name)
                    }}
                    className="btn-edit"
                  >
                    ✏️
                  </button>
                  <button 
                    onClick={() => handleDelete(category.id)}
                    className="btn-delete"
                  >
                    🗑️
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
