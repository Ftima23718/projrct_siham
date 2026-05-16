import React, { useState, useEffect } from 'react'
import { productService } from '../../services'
import { LoadingSpinner } from '../common/LoadingSpinner'
import { ErrorAlert } from '../common/ErrorAlert'
import { formatPrice, formatDate } from '../../utils/formatters'
import './ProductList.css'

export const ProductList = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)

  useEffect(() => {
    fetchProducts()
  }, [page])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const response = await productService.getAll(page, 10)
      setProducts(response.content)
      setTotalPages(response.totalPages)
      setError(null)
    } catch (err) {
      setError('Erreur lors du chargement des produits')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!search.trim()) {
      fetchProducts()
      return
    }
    
    setLoading(true)
    try {
      const response = await productService.search(search, 0, 10)
      setProducts(response.content)
      setTotalPages(response.totalPages)
      setPage(0)
    } catch (err) {
      setError('Erreur lors de la recherche')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Êtes-vous sûr ?')) return
    
    try {
      await productService.delete(id)
      fetchProducts()
    } catch (err) {
      setError('Erreur lors de la suppression')
    }
  }

  if (loading && page === 0) return <LoadingSpinner />

  return (
    <div className="product-list">
      <h1>📦 Produits</h1>
      
      {error && <ErrorAlert message={error} onClose={() => setError(null)} />}

      <div className="list-header">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Rechercher..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="btn-search">🔍</button>
        </form>
        <a href="/products/new" className="btn-primary">
          ➕ Nouveau produit
        </a>
      </div>

      <div className="table-container">
        <table className="products-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Référence</th>
              <th>Prix</th>
              <th>Stock</th>
              <th>Catégorie</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{product.reference}</td>
                <td>{formatPrice(product.price)} €</td>
                <td className={product.quantity < product.minimumQuantity ? 'low-stock' : ''}>
                  {product.quantity}
                </td>
                <td>{product.categoryName}</td>
                <td className="actions">
                  <a href={`/products/${product.id}`} className="btn-edit">✏️</a>
                  <button 
                    onClick={() => handleDelete(product.id)}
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
