import { createSlice, nanoid } from "@reduxjs/toolkit"



const initialState = {
    todos : [],
    completed : false,
}

const TodoSlice = createSlice({
    name : "todos",
    initialState ,
    reducers : {
        addTodos : (state,action)=>{
            const newtodos= {
                id : nanoid(),
                text : action.payload,
                completed : false
            }

            state.todos.push(newtodos)
        },
        deleteTodos : (state,action) =>{
            state.todos = state.todos.filter((todo) => todo.id != action.payload);
        },
        toggleTodos: (state,action)=>{

            const todo = state.todos.find((todo)=>todo.id === action.payload);

            if(todo){
                todo.completed = !todo.completed;
            }

        } 
    }

})


export const {addTodos ,deleteTodos, toggleTodos} = TodoSlice.actions

export default TodoSlice.reducer