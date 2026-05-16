import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  currentOrder: null,
  loading: false,
  error: null
}

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setOrders: (state, action) => {
      state.items = action.payload
      state.error = null
    },
    setCurrentOrder: (state, action) => {
      state.currentOrder = action.payload
    },
    addOrder: (state, action) => {
      state.items.push(action.payload)
    },
    updateOrder: (state, action) => {
      const index = state.items.findIndex(o => o.id === action.payload.id)
      if (index !== -1) {
        state.items[index] = action.payload
      }
    },
    deleteOrder: (state, action) => {
      state.items = state.items.filter(o => o.id !== action.payload)
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
      state.loading = false
    }
  }
})

export const { setOrders, setCurrentOrder, addOrder, updateOrder, deleteOrder, setLoading, setError } = orderSlice.actions
export default orderSlice.reducer
