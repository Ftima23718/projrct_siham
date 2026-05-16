import React from 'react'
import './LoadingSpinner.css'

export const LoadingSpinner = () => {
  return (
    <div className="spinner-container">
      <div className="spinner"></div>
      <p>Chargement...</p>
    </div>
  )
}
