import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'





export const getProducts = createAsyncThunk(('products/getProducts'),async()=>{
  try {
    const response = await axios.get("https://fakestoreapi.com/products/");
    console.log("işlem başarılı")
    return response.data
  } catch (error) {
   console.log("başarısız");
   throw error 
  }
})

const initialState = {
    items: [],
    status: 'idle',
    error: null

}

export const productSlice = createSlice({
    name: 'product',
    initialState,
    reducers: {

    },
    extraReducers:(builder)=>{
     builder.addCase(getProducts.fulfilled, (state,action)=>{
      state.items = action.payload;
     })
     
    }
    
})

export const { } = productSlice.actions

export default productSlice.reducer