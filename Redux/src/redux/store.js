import { configureStore } from "@reduxjs/toolkit";
import cartReducer from './slice';
import productReducer from './Productslice'

const store = configureStore({
        reducer:{
            cart: cartReducer,
            products:productReducer,
        }
})

export default store;