import TodoInput from "./components/TodoInput"
import TodoList from "./components/TodoList"


function TodoPage() {
    return (
        <div className="min-h-screen bg-gray-950 flex items-center justify-center p-6">
            <div className="w-full max-w-xl bg-gray-900 shadow-2xl rounded-2xl p-6 border border-gray-800">

                <h1 className="text-3xl font-bold text-white mb-6 text-center">
                    📝 Todo App
                </h1>

                {/* <!-- TodoInput Component --> */}
                <TodoInput />               

                {/* <!-- TodoList Component --> */}
                <TodoList />

            </div>
        </div>
    )
}

export default TodoPage
