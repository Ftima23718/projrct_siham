import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { inventoryService, productService } from '../../services'
import { LoadingSpinner } from '../common/LoadingSpinner'
import { ErrorAlert, SuccessAlert } from '../common/ErrorAlert'
import './InventoryForm.css'

export const InventoryForm = () => {
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const [formData, setFormData] = useState({
    productId: '',
    type: 'ENTRY',
    quantity: '',
    referenceNumber: '',
    notes: ''
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productService.getAll(0, 100)
        setProducts(response.content)
      } catch (err) {
        setError('Erreur lors du chargement des produits')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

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
    
    if (!formData.productId) {
      newErrors.productId = 'Sélectionnez un produit'
    }
    if (!formData.quantity || parseInt(formData.quantity) <= 0) {
      newErrors.quantity = 'La quantité doit être positive'
    }
    if (!formData.referenceNumber.trim()) {
      newErrors.referenceNumber = 'La référence est requise'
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
      const data = {
        ...formData,
        productId: parseInt(formData.productId),
        quantity: parseInt(formData.quantity)
      }

      await inventoryService.addMovement(data)
      setSuccess('Mouvement enregistré avec succès !')
      
      setTimeout(() => navigate('/inventory'), 2000)
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la sauvegarde')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="inventory-form-container">
      <h1>➕ Nouveau mouvement</h1>
      
      {error && <ErrorAlert message={error} onClose={() => setError(null)} />}
      {success && <SuccessAlert message={success} />}

      <form onSubmit={handleSubmit} className="inventory-form">
        <div className="form-group">
          <label>Produit *</label>
          <select
            name="productId"
            value={formData.productId}
            onChange={handleChange}
            className={errors.productId ? 'error' : ''}
          >
            <option value="">-- Sélectionner un produit --</option>
            {products.map(product => (
              <option key={product.id} value={product.id}>
                {product.name} ({product.reference})
              </option>
            ))}
          </select>
          {errors.productId && <span className="error-text">{errors.productId}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Type *</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
            >
              <option value="ENTRY">➕ Entrée</option>
              <option value="EXIT">➖ Sortie</option>
              <option value="ADJUSTMENT">⚖️ Ajustement</option>
            </select>
          </div>

          <div className="form-group">
            <label>Quantité *</label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              className={errors.quantity ? 'error' : ''}
              min="1"
              step="1"
            />
            {errors.quantity && <span className="error-text">{errors.quantity}</span>}
          </div>
        </div>

        <div className="form-group">
          <label>Référence (Bon de livraison, BL, etc.) *</label>
          <input
            type="text"
            name="referenceNumber"
            value={formData.referenceNumber}
            onChange={handleChange}
            className={errors.referenceNumber ? 'error' : ''}
            placeholder="Ex: BL-2024-001"
          />
          {errors.referenceNumber && <span className="error-text">{errors.referenceNumber}</span>}
        </div>

        <div className="form-group">
          <label>Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Commentaires additionnels..."
            rows="4"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? 'Enregistrement...' : 'Enregistrer le mouvement'}
          </button>
          <button 
            type="button" 
            className="btn-secondary"
            onClick={() => navigate('/inventory')}
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  )
}
