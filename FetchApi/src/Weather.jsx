import { useEffect } from "react"

function Weather() {
    useEffect(()=>{
        const weather = async()=>{
            const url = "https://geocoding-api.open-meteo.com/v1/search?name=Mumbai&count=1"
            const weatherData = await fetch(url);
            const data = await weatherData.text();
            console.log(data);   
        }

        weather();
    },[])

  return (
    <div>
      
    </div>
  )
}

export default Weather
