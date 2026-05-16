import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { loginSuccess } from '../../store/slices/authSlice'
import { authService } from '../../services'
import { ErrorAlert, SuccessAlert } from '../common/ErrorAlert'
import { LoadingSpinner } from '../common/LoadingSpinner'
import './Auth.css'

export const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const response = await authService.login(email, password)
      const user = { email }
      
      dispatch(loginSuccess({ token: response.accessToken, user }))
      localStorage.setItem('token', response.accessToken)
      localStorage.setItem('user', JSON.stringify(user))
      
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Connexion échouée')
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>🔐 Connexion</h1>
        
        {error && <ErrorAlert message={error} onClose={() => setError(null)} />}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="email@exemple.com"
            />
          </div>

          <div className="form-group">
            <label>Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            Connexion
          </button>
        </form>

        <p className="auth-link">
          Pas de compte ? <Link to="/register">S'inscrire</Link>
        </p>
      </div>
    </div>
  )
}
