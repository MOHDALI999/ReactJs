import { useState } from "react"
import FirstBox from "./FirstBox"
import { SubjectContext } from "./ContextData";

function MainBox() {
    const [subject,setSubject] = useState("");

  return (
    <div className="w-full h-screen bg-amber-300">
        <h1 className="text-4xl text-center p-10">ContextApi</h1>
        <form className="flex gap-10">
            <label className="text-3xl">Subject: </label>
            <select className="border-2" value={subject} onChange={(e)=>setSubject(e.target.value)}>
                <option value="">Select Subject</option>
                <option value="History">History</option>
                <option value="English">English</option>
                <option value="Hindi">Hindi</option>
                <option value="Maths">Maths</option>
            </select>

            <button type="button" className="border-2 p-3" onClick={()=>setSubject("")}>Clear Subject</button>
        </form>
        <SubjectContext.Provider value={subject}>
            <FirstBox />
        </SubjectContext.Provider>
    </div>
  )
}

export default MainBox
