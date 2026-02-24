import { useEffect, useState } from "react";

function Recipe() {
    const [recipes, setRecipes] = useState([]);

    useEffect(() => {
        async function fetchJoke() {
            try {
                const url = 'https://jellybellywikiapi.onrender.com/api/recipes/';
                // const options = {
                //   method: 'GET',
                //   headers: {
                //     'x-rapidapi-key': '485a9cbe23mshcbf90317f63c441p171988jsn9f4bd7153873',
                //     'x-rapidapi-host': 'tasty.p.rapidapi.com'
                //   }
                // };
                const response = await fetch(url);
                const result = await response.json();
                console.log(result);
                setRecipes(result.items)
            } catch (error) {
                console.error(error);
            }
        }

        fetchJoke();
    }, []);

    return (
        <>
            <h1>Recipes</h1>
            <div className="grid grid-cols-3">
                {recipes.map(recipe => (
                    <div key={recipe.recipeId} className="max-w-100 w-full h-100 ">
                        <img src={recipe.imageUrl} alt={recipe.name} style={{width:"400px" , height:"200px", objectFit:"cover"}}/>
                        <h3>{recipe.name}</h3>
                        <p>{recipe.description}</p>
                        <span>{recipe.totalTime}</span>
                    </div>
                ))}
            </div>
        </>
    );
}

export default Recipe;
