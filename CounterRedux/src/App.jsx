import { useDispatch, useSelector } from "react-redux";
import { addvalue, incrementByAmount, removevalue, reset } from "./redux/slice";
import { useState } from "react";

function App() {

  const [number,setNumber]=useState();

  const dispatch = useDispatch();
  const selector = useSelector((state)=>state.calculation.value)
  return (
    <>
      <div className="bg-linear-to-br from-gray-900 to-gray-800 min-h-screen flex items-center justify-center">

        <div className="bg-gray-950 text-white p-8 rounded-2xl shadow-2xl w-96 border border-gray-700">

          <h1 className="text-3xl font-bold text-center mb-6 tracking-wide">
            Counter App
          </h1>

          {/* Count Display  */}
          <div className="text-center mb-8">
            <p className="text-gray-400 text-sm uppercase tracking-widest mb-2">Current Count</p>
            <h2 id="countValue" className="text-6xl font-extrabold text-blue-400">{selector}</h2>
          </div>

          {/* Increment & Decrement */}
          <div className="flex justify-between gap-4 mb-6">
            <button
              className="flex-1 bg-red-500 hover:bg-red-600 active:scale-95 transition transform py-3 rounded-xl font-semibold shadow-lg"
              onClick={()=>dispatch(removevalue())}
              >
              - Decrement
            </button>

            <button
              className="flex-1 bg-green-500 hover:bg-green-600 active:scale-95 transition transform py-3 rounded-xl font-semibold shadow-lg"
              onClick={()=>dispatch(addvalue())}
              >
              + Increment
            </button>
          </div>

          {/* Custom Amount */}
          <div className="mb-6">
            <input
              type="number"
              placeholder="Enter custom amount"
              className="w-full p-3 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white mb-3"
              onChange={(e)=> setNumber(e.target.value)}
            />
            <button
              className="w-full bg-blue-500 hover:bg-blue-600 active:scale-95 transition transform py-3 rounded-xl font-semibold shadow-lg"
                onClick={()=>dispatch(incrementByAmount(Number(number)))}
              >
              Increment by Amount
            </button>
          </div>

          {/* Reset */}
          <button
            className="w-full bg-gray-700 hover:bg-gray-600 active:scale-95 transition transform py-3 rounded-xl font-semibold shadow-lg"
            onClick={()=>dispatch(reset())}
            >
            Reset
          </button>

        </div>

      </div>
    </>
  )
}

export default App
