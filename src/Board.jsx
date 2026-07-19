import { useState, useEffect } from 'react'
import './Board.css'

const pokemon_list = [
        {id:0, url:'#', alt: 'bulbasaur'},
        {id:1, url:'#', alt: 'charmander'},
        {id:2, url:'#', alt: 'squirtle'},
        {id:3, url:'#', alt: 'chikorita'},
        {id:4, url:'#', alt: 'cyndaquil'},
        {id:5, url:'#', alt: 'totodile'},
        {id:6, url:'#', alt: 'treecko'},
        {id:7, url:'#', alt: 'torchic'},
        {id:8, url:'#', alt: 'mudkip'},
        {id:9, url:'#', alt: 'greninja'},


    ];

function shuffleArray(array) {
    const shuffled = [...array]; // Create a copy so we don't mutate the original data
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; // Swap elements
    }
    return shuffled;
}



export function Board() {
    const [pokemon, setPokemon] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [score, setScore] = useState(0);
    const [highscore, setHighScore] = useState(0);
    const [clickedCards, setClickedCards] = useState([]);

    const handleCardClick = (id) => {
    console.log("card clicked");
    // const randomizedDeck = shuffleArray(fullyLoadedDeck);
    // setPokemon(randomizedDeck);
    if (clickedCards.includes(id)){
        console.log("Game Over")
        setClickedCards([]);
        setScore(0);
    }
    else{
        const nextScore = score + 1;
        setScore(nextScore);
        
        if (nextScore > highscore){
            setHighScore(nextScore);
        }
        
        // Win screen

        if (nextScore == pokemon_list.length){
            console.log("you win")
        }
        setClickedCards(
            prevClicked => [...prevClicked, id]
        );
    }
    
    setPokemon(prevPokemon => shuffleArray(prevPokemon));
}

    useEffect(() => {
        console.log("Score: " + score);
        console.log("highScore: " + highscore);
        console.log(clickedCards)
        async function fetchPokemonData(){
            try{

                const fetchPromises = pokemon_list.map(async (poke) => {
                    const resp = await fetch(`https://pokeapi.co/api/v2/pokemon/${poke.alt}`);
                    if (!resp.ok){
                        throw new Error(`HTTP error: ${resp.status}`)

                    }
                    const data = await resp.json();
                    const sprite = data.sprites.versions['generation-ix']['scarlet-violet'].front_default;
                    //const sprite = data.sprites.versions['generation-ix']['scarlet-violet'].front_default
                    //               || data.sprites.other['official-artwork'].front_default;
                    return {
                        ...poke,
                        url:sprite
                    };
                });
                
                const fullyLoadedDeck = await Promise.all(fetchPromises);
                const randomizedDeck = shuffleArray(fullyLoadedDeck);
                setPokemon(randomizedDeck);
            }
            catch (err) {
                setError(err.message);              // Handle network or parsing errors
            } finally {
                setLoading(false);                  // Turn off the loading spinner
            }
            

        }
    
        fetchPokemonData();
    }, [score, clickedCards, highscore]);

    if (loading) return <p>Loading users...</p>;
    if (error) return <p>Error loading data: {error}</p>;
    
    return (
        <>
            <div className="scoreBoard">
                <p>Score: {score}</p>
                <p>High Score: {highscore}</p>
            </div>

            <div className="grid-container">
                {pokemon.map((img) => (
                    <div key={img.id} className="grid-item" onClick={() => handleCardClick(img.id)}>
                        <img src={img.url} alt={img.alt} />
                    </div>   
            ))}
            </div>
        
        
        </>


    )
}

