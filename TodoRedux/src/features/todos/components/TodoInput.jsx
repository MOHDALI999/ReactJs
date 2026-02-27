import { useState } from "react";
import { useDispatch } from "react-redux"
import { addTodos } from "../todoSlice";


function TodoInput() {
    const dispatch = useDispatch();
    const [text,setText] = useState();

    return (
        <div className="flex gap-3 mb-6">
            <input
                type="text"
                placeholder="Add a new task..."
                className="flex-1 px-4 py-3 rounded-xl bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                onChange={(e)=>setText(e.target.value)}
            />
            <button
                className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold transition"
                onClick={()=>dispatch(addTodos(text))}
            >
                Add
            </button>
        </div>
    )
}

export default TodoInput
