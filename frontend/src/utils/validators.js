export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export const validatePassword = (password) => {
  return password && password.length >= 6
}

export const validateProductForm = (product) => {
  const errors = {}
  
  if (!product.name?.trim()) errors.name = 'Le nom est requis'
  if (!product.reference?.trim()) errors.reference = 'La référence est requise'
  if (!product.price || product.price <= 0) errors.price = 'Le prix doit être > 0'
  if (!product.categoryId) errors.categoryId = 'La catégorie est requise'
  
  return errors
}

export const validateCategoryForm = (category) => {
  const errors = {}
  
  if (!category.name?.trim()) errors.name = 'Le nom est requis'
  
  return errors
}
