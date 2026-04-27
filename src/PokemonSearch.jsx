import React, { useState } from 'react';
import BackButton from './BackButton';

export default function PokemonSearch({ onBack }) {
  const [query, setQuery] = useState('');
  const [pokemonData, setPokemonData] = useState(null);
  const [error, setError] = useState('');

  const searchPokemon = async () => {
    try {
      setError('');
      setPokemonData(null);
      // Convert to lowercase as the API requires lowercase names
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${query.toLowerCase()}`);
      
      if (!response.ok) {
        throw new Error("Pokemon not found!");
      }

      const data = await response.json();
      setPokemonData(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2>Pokemon Finder</h2>
      
      <input 
        type="text" 
        placeholder="Enter pokemon name..." 
        value={query} 
        onChange={(e) => setQuery(e.target.value)} 
      />
      <button onClick={searchPokemon}>Search</button>

      {error && <p>{error}</p>}

      {pokemonData && (
        <div>
          <h3>{pokemonData.name}</h3>
          <img src={pokemonData.sprites.front_default} alt={pokemonData.name} />
          <p>Height: {pokemonData.height}</p>
          <p>Weight: {pokemonData.weight}</p>
        </div>
      )}

      <BackButton onBack={onBack} />
    </div>
  );
}