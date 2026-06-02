import { useState } from 'react'
import './Board.css'

export function Board() {

    const pokemon = [
        {id:0, url:'#', alt: 'bulbasaur'},
        {id:1, url:'#', alt: 'charmander'},
        {id:2, url:'#', alt: 'squirtle'},
        {id:3, url:'#', alt: 'chikorita'},
        {id:4, url:'#', alt: 'cyndaquil'},
        {id:5, url:'#', alt: 'todadile'},
        {id:6, url:'#', alt: 'treeko'},
        {id:7, url:'#', alt: 'torchic'},
        {id:8, url:'#', alt: 'mudkip'},
        {id:9, url:'#', alt: 'greninja'},


    ];
    return (
        <>
            <div className="grid-container">
                {pokemon.map((img) => (
                    <div key={img.id} className="grid-item">
                        <img src={img.url} alt={img.alt} />
                    </div>   
            ))}
            </div>
        
        
        </>


    )
}

