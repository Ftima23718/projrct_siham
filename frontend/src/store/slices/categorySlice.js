import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  loading: false,
  error: null
}

const categorySlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    setCategories: (state, action) => {
      state.items = action.payload
      state.error = null
    },
    addCategory: (state, action) => {
      state.items.push(action.payload)
    },
    updateCategory: (state, action) => {
      const index = state.items.findIndex(c => c.id === action.payload.id)
      if (index !== -1) {
        state.items[index] = action.payload
      }
    },
    deleteCategory: (state, action) => {
      state.items = state.items.filter(c => c.id !== action.payload)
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

export const { setCategories, addCategory, updateCategory, deleteCategory, setLoading, setError } = categorySlice.actions
export default categorySlice.reducer
