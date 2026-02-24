import { useEffect, useState } from "react"

function Joke() {
    const [setup,setSetup] =useState("");
     const [punchline,setPunchline] =useState("");
    useEffect(()=>{
        const FetchJoke = async() =>{
            
            const url = "https://official-joke-api.appspot.com/random_joke";
            const jokeFetch = await fetch(url);
            const data= await jokeFetch.json(); 
            setSetup(data.setup);
            setPunchline(data.punchline);
        }

        return ()=>{FetchJoke()}
    },[])
  return (
    <div>
        <h1>Setup : {setup}</h1>
        <span>Punchline : {punchline}</span>
    </div>
  )
}

export default Joke
