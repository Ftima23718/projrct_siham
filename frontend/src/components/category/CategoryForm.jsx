import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { categoryService } from '../../services'
import { LoadingSpinner } from '../common/LoadingSpinner'
import { ErrorAlert } from '../common/ErrorAlert'
import './CategoryForm.css'

export const CategoryForm = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEditMode = !!id

  const [formData, setFormData] = useState({
    name: '',
    description: ''
  })
  const [loading, setLoading] = useState(isEditMode)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (isEditMode) {
      const fetchCategory = async () => {
        try {
          const response = await categoryService.getById(id)
          setFormData({
            name: response.name,
            description: response.description || ''
          })
        } catch (err) {
          setError('Erreur lors du chargement de la catégorie')
        } finally {
          setLoading(false)
        }
      }

      fetchCategory()
    }
  }, [id, isEditMode])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Le nom est requis'
    }

    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const formErrors = validateForm()
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors)
      return
    }

    setSubmitting(true)
    setError(null)

    try {
      if (isEditMode) {
        await categoryService.update(id, formData)
        setSuccess('Catégorie mise à jour avec succès !')
      } else {
        await categoryService.create(formData)
        setSuccess('Catégorie créée avec succès !')
      }
      
      setTimeout(() => navigate('/categories'), 2000)
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la sauvegarde')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="category-form-container">
      <h1>{isEditMode ? '✏️ Modifier la catégorie' : '➕ Nouvelle catégorie'}</h1>
      
      {error && <ErrorAlert message={error} onClose={() => setError(null)} />}
      {success && <div className="success-message">{success}</div>}

      <form onSubmit={handleSubmit} className="category-form">
        <div className="form-group">
          <label>Nom *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? 'error' : ''}
            placeholder="Ex: Électronique"
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description de la catégorie..."
            rows="4"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? 'Enregistrement...' : isEditMode ? 'Mettre à jour' : 'Créer'}
          </button>
          <button 
            type="button" 
            className="btn-secondary"
            onClick={() => navigate('/categories')}
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  )
}
