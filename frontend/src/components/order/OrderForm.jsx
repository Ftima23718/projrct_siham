import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { productService, orderService } from '../../services'
import { addToCart, removeFromCart, updateQuantity, clearCart } from '../../store/slices/cartSlice'
import { LoadingSpinner } from '../common/LoadingSpinner'
import { ErrorAlert } from '../common/ErrorAlert'
import './OrderForm.css'

export const OrderForm = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { items, totalPrice, totalQuantity } = useSelector(state => state.cart)
  
  const [products, setProducts] = useState([])
  const [selectedProduct, setSelectedProduct] = useState('')
  const [quantity, setQuantity] = useState('1')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productService.getAll(0, 100)
        setProducts(response.content || response)
      } catch (err) {
        setError('Erreur lors du chargement des produits')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const handleAddToCart = (e) => {
    e.preventDefault()
    
    if (!selectedProduct || !quantity) {
      setError('Veuillez sélectionner un produit et une quantité')
      return
    }

    const product = products.find(p => p.id === parseInt(selectedProduct))
    if (!product) {
      setError('Produit non trouvé')
      return
    }

    if (parseInt(quantity) <= 0 || parseInt(quantity) > product.quantity) {
      setError('Quantité invalide ou non disponible')
      return
    }

    dispatch(addToCart({
      id: product.id,
      name: product.name,
      reference: product.reference,
      price: product.price,
      quantity: parseInt(quantity)
    }))

    setSelectedProduct('')
    setQuantity('1')
    setError(null)
  }

  const handleRemoveFromCart = (productId) => {
    dispatch(removeFromCart(productId))
  }

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveFromCart(productId)
    } else {
      dispatch(updateQuantity({ id: productId, quantity: newQuantity }))
    }
  }

  const handleSubmitOrder = async (e) => {
    e.preventDefault()
    
    if (items.length === 0) {
      setError('Le panier est vide')
      return
    }

    setSubmitting(true)
    setError(null)

    try {
      const orderData = {
        items: items.map(item => ({
          productId: item.id,
          quantity: item.quantity,
          unitPrice: item.price
        })),
        notes
      }

      await orderService.create(orderData)
      setSuccess('Commande créée avec succès !')
      dispatch(clearCart())
      
      setTimeout(() => navigate('/orders'), 2000)
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la création de la commande')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="order-form-container">
      <h1>📦 Nouvelle commande</h1>
      
      {error && <ErrorAlert message={error} onClose={() => setError(null)} />}

      <div className="order-form-layout">
        {/* Section Ajout de produits */}
        <div className="products-section">
          <h2>Sélectionner des produits</h2>
          <form onSubmit={handleAddToCart} className="add-product-form">
            <div className="form-group">
              <label>Produit *</label>
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="product-select"
              >
                <option value="">-- Choisir un produit --</option>
                {products.map(product => (
                  <option key={product.id} value={product.id}>
                    {product.name} ({product.reference}) - Stock: {product.quantity}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Quantité *</label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                min="1"
                className="quantity-input"
              />
            </div>

            <button type="submit" className="btn-add-product">
              ➕ Ajouter au panier
            </button>
          </form>

          {/* Affichage du panier */}
          <div className="cart-section">
            <h2>📋 Panier ({totalQuantity} articles)</h2>
            
            {items.length === 0 ? (
              <p className="empty-cart">Le panier est vide</p>
            ) : (
              <div className="cart-items">
                {items.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="item-info">
                      <h3>{item.name}</h3>
                      <p className="item-reference">{item.reference}</p>
                      <p className="item-price">{item.price.toFixed(2)} €/unité</p>
                    </div>
                    
                    <div className="item-quantity">
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        className="btn-qty"
                      >
                        ➖
                      </button>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => handleUpdateQuantity(item.id, parseInt(e.target.value))}
                        min="1"
                        className="qty-input"
                      />
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        className="btn-qty"
                      >
                        ➕
                      </button>
                    </div>

                    <div className="item-total">
                      <p className="total-label">Total</p>
                      <p className="total-price">{(item.price * item.quantity).toFixed(2)} €</p>
                    </div>

                    <button
                      onClick={() => handleRemoveFromCart(item.id)}
                      className="btn-remove"
                      title="Supprimer du panier"
                    >
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Section Résumé et commande */}
        <div className="order-summary">
          <h2>Résumé de commande</h2>
          
          <div className="summary-stats">
            <div className="stat">
              <span className="stat-label">Articles</span>
              <span className="stat-value">{totalQuantity}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Prix total</span>
              <span className="stat-value">{totalPrice.toFixed(2)} €</span>
            </div>
          </div>

          <form onSubmit={handleSubmitOrder} className="order-details-form">
            <div className="form-group">
              <label>Notes de commande</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ajoutez des notes ou des commentaires..."
                rows="6"
                className="notes-textarea"
              />
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="btn-submit"
                disabled={submitting || items.length === 0}
              >
                {submitting ? 'Création...' : '✅ Créer la commande'}
              </button>
              <button
                type="button"
                className="btn-cancel"
                onClick={() => {
                  dispatch(clearCart())
                  navigate('/orders')
                }}
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
