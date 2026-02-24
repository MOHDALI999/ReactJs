import { useContext } from "react";
import { Title } from "../assets/ContextTimepass";


function Thirdtime() {
    const data = useContext(Title);
  return (
    <div>
      <h2>Title = {data}</h2>
    </div>
  )
}

export default Thirdtime
