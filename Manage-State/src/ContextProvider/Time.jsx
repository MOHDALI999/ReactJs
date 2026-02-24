import { useState } from "react";
import SeconeTime from "./SeconeTime"
import { Title } from "../assets/ContextTimepass";

function Time() {
    const [value,setValue]=useState();
    const handelInput = (e)=>{
        e.preventDefault();
        setValue(e.target.value);
        
    }
  return (
    <div>
      <form>
        <input placeholder="you write any things you want" className="w-50 p-2 border" value={value} onChange={handelInput}/>
      </form>
      <Title value={value}>
      <SeconeTime />
      </Title>
    </div>
  )
}

export default Time
