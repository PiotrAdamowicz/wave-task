import {
    usePokemonQuery,
    usePokemonSpriteQuery,
} from "@/hooks/usePokemonQuery";
import type { Pokemon } from "@/types/Pokemon";

function PokeList() {
    const { data: pokemons, isLoading, error } = usePokemonQuery("");
    const { data: sprite } = usePokemonSpriteQuery();

    if (error) <p className="text-red-500">{error.message}</p>;
    if (isLoading) <p className="text-blue-500">Loading...</p>;

    return (
        <ul className="grid">
            {pokemons?.map((pokemon: Pokemon) => (
                <li>
                    <p>{pokemon.name}</p>
                    {sprite ? (
                        <img src={sprite.sprites.front_default} />
                    ) : (
                        "No sprite"
                    )}
                </li>
            ))}
        </ul>
    );
}

export default PokeList;
