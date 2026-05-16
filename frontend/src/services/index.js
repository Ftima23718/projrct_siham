import api from './api'

export const authService = {
  register: (fullName, email, password) =>
    api.post('/auth/register', { fullName, email, password }),
  
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  
  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }
}

export const productService = {
  getAll: (page = 0, size = 10) =>
    api.get('/products', { params: { page, size } }),
  
  search: (query, page = 0, size = 10) =>
    api.get('/products/search', { params: { q: query, page, size } }),
  
  getById: (id) =>
    api.get(`/products/${id}`),
  
  create: (data) =>
    api.post('/products', data),
  
  update: (id, data) =>
    api.put(`/products/${id}`, data),
  
  delete: (id) =>
    api.delete(`/products/${id}`),
  
  getLowStock: (page = 0, size = 10) =>
    api.get('/products/low-stock', { params: { page, size } })
}

export const categoryService = {
  getAll: () =>
    api.get('/categories'),
  
  getById: (id) =>
    api.get(`/categories/${id}`),
  
  create: (data) =>
    api.post('/categories', data),
  
  update: (id, data) =>
    api.put(`/categories/${id}`, data),
  
  delete: (id) =>
    api.delete(`/categories/${id}`)
}

export const inventoryService = {
  getAll: (page = 0, size = 10) =>
    api.get('/inventory-movements', { params: { page, size } }),
  
  getByProduct: (productId, page = 0, size = 10) =>
    api.get(`/inventory-movements/product/${productId}`, { params: { page, size } }),
  
  getByType: (type, page = 0, size = 10) =>
    api.get(`/inventory-movements/type/${type}`, { params: { page, size } }),
  
  create: (data) =>
    api.post('/inventory-movements', data)
}

export const notificationService = {
  getByUser: (userId, page = 0, size = 10) =>
    api.get(`/notifications/user/${userId}`, { params: { page, size } }),
  
  getUnreadCount: (userId) =>
    api.get(`/notifications/user/${userId}/unread-count`),
  
  markAsRead: (id) =>
    api.put(`/notifications/${id}/read`),
  
  delete: (id) =>
    api.delete(`/notifications/${id}`)
}

export const orderService = {
  getAll: (page = 0, size = 10) =>
    api.get('/orders', { params: { page, size } }),
  
  getMyOrders: (page = 0, size = 10) =>
    api.get('/orders/my-orders', { params: { page, size } }),
  
  getByStatus: (status, page = 0, size = 10) =>
    api.get(`/orders/status/${status}`, { params: { page, size } }),
  
  getById: (id) =>
    api.get(`/orders/${id}`),
  
  create: (data) =>
    api.post('/orders', data),
  
  updateStatus: (id, status) =>
    api.put(`/orders/${id}/status`, null, { params: { status } }),
  
  delete: (id) =>
    api.delete(`/orders/${id}`)
}

export const userService = {
  getAll: (page = 0, size = 10) =>
    api.get('/users', { params: { page, size } }),
  
  getById: (id) =>
    api.get(`/users/${id}`),
  
  getByEmail: (email) =>
    api.get(`/users/email/${email}`),
  
  updateRole: (id, roleId) =>
    api.put(`/users/${id}/role/${roleId}`),
  
  updateStatus: (id, status) =>
    api.put(`/users/${id}/status`, null, { params: { status } }),
  
  delete: (id) =>
    api.delete(`/users/${id}`)
}

export const dashboardService = {
  getStats: () =>
    api.get('/dashboard/stats'),
  
  getRecentProducts: (page = 0, size = 5) =>
    api.get('/dashboard/recent-products', { params: { page, size } }),
  
  getLowStockProducts: (page = 0, size = 5) =>
    api.get('/dashboard/low-stock', { params: { page, size } }),
  
  getRecentOrders: (page = 0, size = 5) =>
    api.get('/dashboard/recent-orders', { params: { page, size } }),
  
  getRecentMovements: (page = 0, size = 5) =>
    api.get('/dashboard/recent-movements', { params: { page, size } })
}
