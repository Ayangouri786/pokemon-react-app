import { useEffect, useState } from "react";
import "./index.css";
import PokemonCards from "./PokemonCards";
export default function Pokemon(){
    const [pokemon, setPokemon] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");
     const API = "https://pokeapi.co/api/v2/pokemon?limit=100&offset=0";

    let fetchPokemon = async () => {
        try {
            let res = await fetch(API);
            let data = await res.json();
            console.log(data);
            
            let detailedPokemonData = data.results.map(async (currPokemon) => {
                // console.log(currPokemon.url);
                try {
                    const response = await fetch(currPokemon.url);
                    const pokemonData = await response.json();
                    // console.log(pokemonData);
                    return pokemonData;
                } catch (error) {
                    console.log(error);
                    setError(error)
                }
            });

            // console.log(detailedPokemonData); // Promise
            const detailedResponse = await Promise.all(detailedPokemonData);
            console.log(detailedResponse);
            setPokemon(detailedResponse);
            setLoading(false);

        } catch (error) {
            console.log(error);
            setLoading(false);
            setError(error);
        }
    }

    useEffect(()=>{
        fetchPokemon();
    }, []);

    // search functionality
    const searchData = pokemon.filter((currPokemon) => currPokemon.name.toLowerCase().includes(search.toLowerCase())); 

    if(loading){
        return (
            <div>
                <h1>Loading....</h1>
            </div>
        )
    }

    if(error){
        return (
            <div>
                <h2>{error.message}</h2>
            </div>
        )
    }

    return (
        <>
            <section className="container">
                <header>
                    <h1>Lets Catch Pokemon</h1>
                </header>
                <div className="pokemon-search">
                    <input type="text" placeholder="Search Pokemon" value={search} onChange={(e)=> setSearch(e.target.value)}></input>
                </div>
                <div>
                    <ul className="cards">
                        {
                            searchData.map((curPokemon) => {
                                return <PokemonCards key={curPokemon.id} pokemonData = {curPokemon}/>
                            })
                        }
                    </ul>
                </div>
            </section>
        </>
    )
}