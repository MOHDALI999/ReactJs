import Subject from "./Subject"


function Student() {
  return (
    <div className="h-80 bg-amber-700 flex justify-center items-center flex-col">
      <h1 className="text-2xl text-center">Student Component</h1>
      <Subject />
    </div>
  )
}

export default Student
