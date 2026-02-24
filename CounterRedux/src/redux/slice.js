import { createSlice } from "@reduxjs/toolkit"




const initialState = {
    value : 0,
}

const Calculation = createSlice({
    name : "calculation",
    initialState,
    reducers:{
        addvalue:(state)=>{
            state.value += 1;
        },
        removevalue:(state)=>{
           state.value>0 ? state.value -= 1 : null;
        },
        incrementByAmount : (state,action)=>{
            state.value = state.value + action.payload;
        },
        reset:(state)=>{
            state.value = 0;
        },
    }
})

export const {addvalue,removevalue,incrementByAmount,reset} =  Calculation.actions;

export default Calculation.reducer;