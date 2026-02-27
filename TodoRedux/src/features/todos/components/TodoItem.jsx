import { useDispatch, useSelector } from "react-redux";
import { deleteTodos, toggleTodos } from "../todoSlice";

function TodoItem() {
    const dispatch = useDispatch();
  const selector = useSelector((state) => state.todos.todos);
  console.log(selector);

  return (
    <>
      {selector.map((todos) => (
        <li key={todos.id} className="flex items-center justify-between bg-gray-800 px-4 py-3 rounded-xl border border-gray-700">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked ={todos.completed}
              onChange={()=>dispatch(toggleTodos(todos.id))}
              className="w-5 h-5 accent-indigo-600 cursor-pointer"
            />
            <span className={`${
                todos.completed ? "line-through text-gray-400" : "text-white"
              }`}>{todos.text}</span>
          </div>
          <button className="text-red-500 hover:text-red-600 font-medium transition" onClick={()=>dispatch(deleteTodos(todos.id))}>
            Delete
          </button>
        </li>
      ))}
    </>
  );
}

export default TodoItem;
