import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { productService, categoryService } from '../../services'
import { LoadingSpinner } from '../common/LoadingSpinner'
import { ErrorAlert, SuccessAlert } from '../common/ErrorAlert'
import { validateProductForm } from '../../utils/validators'
import './ProductForm.css'

export const ProductForm = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    reference: '',
    description: '',
    price: '',
    quantity: 0,
    minimumQuantity: 5,
    categoryId: '',
    status: 'ACTIVE'
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    const fetchData = async () => {
      try {
        const cats = await categoryService.getAll()
        setCategories(cats)
        
        if (id) {
          const product = await productService.getById(id)
          setFormData({
            name: product.name,
            reference: product.reference,
            description: product.description,
            price: product.price,
            quantity: product.quantity,
            minimumQuantity: product.minimumQuantity,
            categoryId: product.categoryId.toString(),
            status: product.status
          })
        }
      } catch (err) {
        setError('Erreur lors du chargement')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [id])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Nettoyer l'erreur du champ
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const formErrors = validateProductForm(formData)
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors)
      return
    }

    setSubmitting(true)
    setError(null)

    try {
      const data = {
        ...formData,
        price: parseFloat(formData.price),
        categoryId: parseInt(formData.categoryId)
      }

      if (id) {
        await productService.update(id, data)
        setSuccess('Produit modifié avec succès !')
      } else {
        await productService.create(data)
        setSuccess('Produit créé avec succès !')
      }

      setTimeout(() => navigate('/products'), 2000)
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la sauvegarde')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="product-form-container">
      <h1>{id ? '✏️ Modifier produit' : '➕ Nouveau produit'}</h1>
      
      {error && <ErrorAlert message={error} onClose={() => setError(null)} />}
      {success && <SuccessAlert message={success} />}

      <form onSubmit={handleSubmit} className="product-form">
        <div className="form-row">
          <div className="form-group">
            <label>Nom *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? 'error' : ''}
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label>Référence *</label>
            <input
              type="text"
              name="reference"
              value={formData.reference}
              onChange={handleChange}
              className={errors.reference ? 'error' : ''}
              disabled={!!id}
            />
            {errors.reference && <span className="error-text">{errors.reference}</span>}
          </div>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Prix *</label>
            <input
              type="number"
              step="0.01"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className={errors.price ? 'error' : ''}
            />
            {errors.price && <span className="error-text">{errors.price}</span>}
          </div>

          <div className="form-group">
            <label>Catégorie *</label>
            <select
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              className={errors.categoryId ? 'error' : ''}
            >
              <option value="">-- Sélectionner --</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
            {errors.categoryId && <span className="error-text">{errors.categoryId}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Quantité</label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Quantité minimale</label>
            <input
              type="number"
              name="minimumQuantity"
              value={formData.minimumQuantity}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Statut</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="ACTIVE">Actif</option>
              <option value="INACTIVE">Inactif</option>
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? 'Sauvegarde...' : 'Enregistrer'}
          </button>
          <button 
            type="button" 
            className="btn-secondary"
            onClick={() => navigate('/products')}
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  )
}
