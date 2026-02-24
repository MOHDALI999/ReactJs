import { configureStore } from "@reduxjs/toolkit";
import CalculationReducer from "./slice"


const store = configureStore({
        reducer:{
            calculation : CalculationReducer,
        },
});

export default store;

