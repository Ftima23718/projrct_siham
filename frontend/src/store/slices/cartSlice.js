import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  totalPrice: 0,
  totalQuantity: 0
}

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.items.find(item => item.id === action.payload.id)
      
      if (existingItem) {
        existingItem.quantity += action.payload.quantity || 1
      } else {
        state.items.push({
          ...action.payload,
          quantity: action.payload.quantity || 1
        })
      }
      
      state.totalQuantity = state.items.reduce((acc, item) => acc + item.quantity, 0)
      state.totalPrice = state.items.reduce((acc, item) => acc + (item.price * item.quantity), 0)
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload)
      state.totalQuantity = state.items.reduce((acc, item) => acc + item.quantity, 0)
      state.totalPrice = state.items.reduce((acc, item) => acc + (item.price * item.quantity), 0)
    },

    updateQuantity: (state, action) => {
      const item = state.items.find(item => item.id === action.payload.id)
      if (item) {
        item.quantity = action.payload.quantity
        if (item.quantity <= 0) {
          state.items = state.items.filter(i => i.id !== action.payload.id)
        }
      }
      state.totalQuantity = state.items.reduce((acc, item) => acc + item.quantity, 0)
      state.totalPrice = state.items.reduce((acc, item) => acc + (item.price * item.quantity), 0)
    },

    clearCart: (state) => {
      state.items = []
      state.totalPrice = 0
      state.totalQuantity = 0
    }
  }
})

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions
export default cartSlice.reducer
