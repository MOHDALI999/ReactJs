import { useEffect, useState } from "react"

function CatFact() {
    const[fact,setFact] =useState("");
    useEffect(()=>{
        const path="https://catfact.ninja/fact";
        const option={
            method:'GET',
            headers:{
                "Content-Type": "application/json"
            }
        }
        const FetchFact = async()=>{
            try{
                const data= await fetch(path,option);
                const fact = await data.json();
                console.log(fact);
                
            }
            catch(error){
                console.log("Error Occuring",error);
            }
            
        }
        FetchFact();
    },[])
  return (
    <div>
      {}
    </div>
  )
}

export default CatFact
