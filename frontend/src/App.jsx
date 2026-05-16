import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './store/store'
import { ProtectedRoute } from './components/auth/ProtectedRoute'
import { Layout } from './components/common/Layout'

// Auth pages
import { LoginPage } from './components/auth/LoginPage'
import { RegisterPage } from './components/auth/RegisterPage'

// Dashboard
import { Dashboard } from './components/dashboard/Dashboard'

// Product pages
import { ProductList } from './components/product/ProductList'
import { ProductForm } from './components/product/ProductForm'

// Category pages
import { CategoryList } from './components/category/CategoryList'
import { CategoryForm } from './components/category/CategoryForm'

// Inventory
import { InventoryPage } from './components/inventory/InventoryPage'

// Orders
import { OrdersPage } from './components/orders/OrdersPage'
import { OrderDetail } from './components/orders/OrderDetail'
import { OrderForm } from './components/order/OrderForm'

// Users
import { UsersPage } from './components/users/UsersPage'

// Notifications
import { NotificationsPage } from './components/notifications/NotificationsPage'

// Reports
import { ReportsPage } from './components/reports/ReportsPage'

// Settings
import { SettingsPage } from './components/settings/SettingsPage'

import './App.css'

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected Routes */}
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <Layout>
                  <Routes>
                    <Route path="/dashboard" element={<Dashboard />} />
                    
                    {/* Products */}
                    <Route path="/products" element={<ProductList />} />
                    <Route path="/products/new" element={<ProductForm />} />
                    <Route path="/products/:id" element={<ProductForm />} />
                    
                    {/* Categories */}
                    <Route path="/categories" element={<CategoryList />} />
                    
                    {/* Inventory */}
                    <Route path="/inventory" element={<InventoryPage />} />
                    
                    {/* Orders */}
                    <Route path="/orders" element={<OrdersPage />} />
                    <Route path="/orders/new" element={<OrderForm />} />
                    <Route path="/orders/:id" element={<OrderDetail />} />
                    
                    {/* Users */}
                    <Route path="/users" element={<UsersPage />} />
                    
                    {/* Notifications */}
                    <Route path="/notifications" element={<NotificationsPage />} />
                    
                    {/* Reports */}
                    <Route path="/reports" element={<ReportsPage />} />
                    
                    {/* Settings */}
                    <Route path="/settings" element={<SettingsPage />} />
                    
                    {/* Default */}
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                  </Routes>
                </Layout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </Provider>
  )
}

export default App
