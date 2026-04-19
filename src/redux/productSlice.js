import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import {getProducts} from "../api/productApi";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const response = await getProducts();
    return response.data.products;
  }
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    products: [],
    filteredProducts: [],
    loading: false
  },

  reducers: {
    searchProduct: (state, action) => {
      state.filteredProducts = state.products.filter(item =>
        item.title.toLowerCase().includes(action.payload.toLowerCase())
      );
    },

    sortProduct: (state, action) => {
      const sorted = [...state.filteredProducts].sort((a,b)=>{
        if(action.payload === "low"){
          return a.price - b.price
        }
        return b.price - a.price
      })

      state.filteredProducts = sorted
    }
  },

  extraReducers: builder => {
    builder
    .addCase(fetchProducts.pending,(state)=>{
      state.loading = true
    })

    .addCase(fetchProducts.fulfilled,(state,action)=>{
      state.products = action.payload
      state.filteredProducts = action.payload
      state.loading = false
    })
  }
})

export const {searchProduct, sortProduct} = productSlice.actions

export default productSlice.reducer