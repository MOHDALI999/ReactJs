import { useEffect, useState } from "react";
import Recipe from "./Recipe"
import Namecheck from "./Namecheck";
import CatFact from "./CatFact";
import Weather from "./Weather";
import Joke from "./Joke";
import DogImg from "./DogImg";
import Post from "./Post";

function App() {
  // const [joke, setJoke] = useState("");

  // useEffect(() => {
  //   async function fetchJoke() {
  //     try {
  //       const url = 'https://tasty.p.rapidapi.com/recipes/list?from=0&size=20&tags=under_30_minutes';
  //       const options = {
  //         method: 'GET',
  //         headers: {
  //           'x-rapidapi-key': '485a9cbe23mshcbf90317f63c441p171988jsn9f4bd7153873',
  //           'x-rapidapi-host': 'tasty.p.rapidapi.com'
  //         }
  //       };
  //       const response = await fetch(url, options);
  //       const result = await response.text();
  //       console.log(result);
  //     } catch (error) {
  //       console.error(error);
  //     }
  //   }

  //   fetchJoke();
  // }, []);

  return (
    <>
      <h1>Api Calling ...</h1>
      {/* <Recipe /> */}
      {/* <Namecheck /> */}
      {/* <CatFact /> */}
      {/* <Weather /> */}
      {/* <Joke />   */}
      {/* <DogImg /> */}
      <Post />
    </>
  );
}

export default App;
