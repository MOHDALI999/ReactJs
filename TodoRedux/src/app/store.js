import { configureStore } from "@reduxjs/toolkit";
import TodoReducer from "../features/todos/todoSlice"

const store = configureStore({
    reducer : {
        todos : TodoReducer
    }
})

export default store;