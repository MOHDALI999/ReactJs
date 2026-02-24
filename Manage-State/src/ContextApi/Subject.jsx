import { useContext } from "react"
import { SubjectContext } from "./ContextData"

function Subject() {
    const subject = useContext(SubjectContext)
  return (
    <div className="h-80 w-full bg-amber-100">
      <h1 className="text-2xl text-center">Subject Component</h1>

      <h1 className="text-5xl text-center p-10">Subject : {subject}</h1>
    </div>
  )
}

export default Subject
