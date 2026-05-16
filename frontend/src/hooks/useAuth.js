import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { loginSuccess, logout } from '../store/slices/authSlice'
import { useEffect } from 'react'

export const useAuth = () => {
  const dispatch = useDispatch()
  const { user, token, isAuthenticated } = useSelector(state => state.auth)
  const navigate = useNavigate()

  useEffect(() => {
    // Charger depuis localStorage si disponible
    const storedToken = localStorage.getItem('token')
    const storedUser = localStorage.getItem('user')
    if (storedToken && storedUser && !isAuthenticated) {
      dispatch(loginSuccess({ token: storedToken, user: JSON.parse(storedUser) }))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    dispatch(logout())
    navigate('/login')
  }

  return { user, token, isAuthenticated, logout: handleLogout }
}
