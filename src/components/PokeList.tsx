import {
    usePokemonListQuery,
    type PokeListItemType,
} from "@/hooks/usePokemonQuery";
import PokeCard from "./PokeCard";

function PokeList() {
    const { data: pokemons, isLoading, error } = usePokemonListQuery("");

    if (error) <p className="text-red-500">{error.message}</p>;
    if (isLoading) <p className="text-blue-500">Loading...</p>;

    return (
        <ul className="grid grid-cols-3">
            {pokemons?.map((pokemon: PokeListItemType) => (
                <PokeCard
                    url={pokemon.url}
                    name={pokemon.name}
                    key={pokemon.name}
                />
            ))}
        </ul>
    );
}

export default PokeList;
