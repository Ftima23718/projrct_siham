import React, { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import './SettingsPage.css'

export const SettingsPage = () => {
  const { user } = useAuth()
  const [settings, setSettings] = useState({
    theme: localStorage.getItem('theme') || 'light',
    language: localStorage.getItem('language') || 'fr',
    notifications: localStorage.getItem('notifications') === 'true',
    emailNotifications: localStorage.getItem('emailNotifications') === 'true'
  })

  const handleThemeChange = (e) => {
    const theme = e.target.value
    setSettings(prev => ({ ...prev, theme }))
    localStorage.setItem('theme', theme)
    document.documentElement.setAttribute('data-theme', theme)
  }

  const handleLanguageChange = (e) => {
    const language = e.target.value
    setSettings(prev => ({ ...prev, language }))
    localStorage.setItem('language', language)
  }

  const handleNotificationsChange = (e) => {
    const notifications = e.target.checked
    setSettings(prev => ({ ...prev, notifications }))
    localStorage.setItem('notifications', notifications)
  }

  const handleEmailNotificationsChange = (e) => {
    const emailNotifications = e.target.checked
    setSettings(prev => ({ ...prev, emailNotifications }))
    localStorage.setItem('emailNotifications', emailNotifications)
  }

  return (
    <div className="settings-page">
      <h1>⚙️ Paramètres</h1>

      <div className="settings-container">
        <div className="settings-section">
          <h2>👤 Profil</h2>
          <div className="setting-item">
            <label>Nom :</label>
            <p>{user?.fullName || user?.email}</p>
          </div>
          <div className="setting-item">
            <label>Email :</label>
            <p>{user?.email}</p>
          </div>
        </div>

        <div className="settings-section">
          <h2>🎨 Apparence</h2>
          <div className="setting-item">
            <label htmlFor="theme">Thème :</label>
            <select 
              id="theme"
              value={settings.theme}
              onChange={handleThemeChange}
            >
              <option value="light">Clair</option>
              <option value="dark">Sombre</option>
              <option value="auto">Automatique</option>
            </select>
          </div>
        </div>

        <div className="settings-section">
          <h2>🌍 Langue</h2>
          <div className="setting-item">
            <label htmlFor="language">Langue :</label>
            <select 
              id="language"
              value={settings.language}
              onChange={handleLanguageChange}
            >
              <option value="fr">Français</option>
              <option value="en">English</option>
              <option value="es">Español</option>
            </select>
          </div>
        </div>

        <div className="settings-section">
          <h2>🔔 Notifications</h2>
          <div className="setting-item checkbox">
            <input 
              type="checkbox"
              id="notifications"
              checked={settings.notifications}
              onChange={handleNotificationsChange}
            />
            <label htmlFor="notifications">Activer les notifications</label>
          </div>
          <div className="setting-item checkbox">
            <input 
              type="checkbox"
              id="emailNotifications"
              checked={settings.emailNotifications}
              onChange={handleEmailNotificationsChange}
            />
            <label htmlFor="emailNotifications">Notifications par email</label>
          </div>
        </div>

        <div className="settings-section">
          <h2>ℹ️ À propos</h2>
          <div className="setting-item">
            <p><strong>Application :</strong> Gestion des Produits v1.0.0</p>
            <p><strong>Version :</strong> 1.0.0</p>
            <p><strong>Dernière mise à jour :</strong> 16/05/2026</p>
          </div>
        </div>
      </div>
    </div>
  )
}
