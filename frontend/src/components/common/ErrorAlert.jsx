import React from 'react'
import './ErrorAlert.css'

export const ErrorAlert = ({ message, onClose }) => {
  if (!message) return null

  return (
    <div className="error-alert">
      <span>❌ {message}</span>
      {onClose && (
        <button className="close-btn" onClick={onClose}>✕</button>
      )}
    </div>
  )
}

export const SuccessAlert = ({ message, onClose }) => {
  if (!message) return null

  return (
    <div className="success-alert">
      <span>✓ {message}</span>
      {onClose && (
        <button className="close-btn" onClick={onClose}>✕</button>
      )}
    </div>
  )
}
