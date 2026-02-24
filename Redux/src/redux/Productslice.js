import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";


export const fetchProduct = createAsyncThunk('products',async()=>{
    const data = await fetch("https://dummyjson.com/products");
    const fetchJson= await data.json();
    return fetchJson.products
})

const initialState={
    items:[],
    state:undefined,
    error:null,
}

const ProductSlice = createSlice({
    name:'ProductSlice',
    initialState,
    extraReducers:(builder)=>{
        builder.addCase(fetchProduct.fulfilled,(state,action)=>{
            state.status="succeeded",
            state.items=action.payload;
        })
    }
})

export default ProductSlice.reducer