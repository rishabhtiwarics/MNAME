import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { products as allProducts } from '../data/products'

// Simulated async fetch (replace with real API call later)
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    await new Promise((resolve) => setTimeout(resolve, 1200))
    return allProducts
  }
)

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
  },
})

export default productsSlice.reducer
