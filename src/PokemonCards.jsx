export default function PokemonCards({ pokemonData }) {
  return (
    <li className="pokemon-card">
      <figure>
        <img
          src={pokemonData.sprites.other.dream_world.front_default}
          alt={pokemonData.name}
          className="pokemon-image"
        />
      </figure>

      
      <h1 className="pokemon-name">{pokemonData.name}</h1>

      
      <div className="pokemon-info pokemon-highlight">
        <p>
          {pokemonData.types.map((currType) => currType.type.name).join(", ")}
        </p>
      </div>

      {/* First Row (Height, Weight, Speed) */}
      <div className="grid-three-cols">
        <div className="pokemon-info">
          Height <span>{pokemonData.height}</span>
        </div>
        <div className="pokemon-info">
          Weight <span>{pokemonData.weight}</span>
        </div>
        <div className="pokemon-info">
          Speed <span>{pokemonData.stats[5].base_stat}</span>
        </div>
      </div>

      {/* Second Row (Attack, Experience, Abilities) */}
      <div className="grid-three-cols">
        <div className="pokemon-info">
          Attack <span>{pokemonData.stats[1].base_stat}</span>
        </div>
        <div className="pokemon-info">
          Experience <span>{pokemonData.base_experience}</span>
        </div>
        <div className="pokemon-info">
          Ability{" "}
          <span>
            {pokemonData.abilities
              .map((abilityInfo) => abilityInfo.ability.name)
              .slice(0, 1)
              .join(", ")}
          </span>
        </div>
      </div>
    </li>
  );
}
