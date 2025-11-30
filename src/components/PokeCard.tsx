import { usePokemonQuery } from "@/hooks/usePokemonQuery";
import PokemnCardTypes from "./PokemnCardTypes";

type PokeCardProps = {
    url: string;
    name: string;
};

function PokeCard(props: PokeCardProps) {
    const { url, name } = props;
    const { data: pokemon, isLoading, error } = usePokemonQuery(url);

    if (isLoading) return <div>Loader</div>;
    if (error) <p className="text-red-500">{error.message}</p>;

    return (
        <li className="flex flex-col w-full">
            {pokemon && (
                <img
                    className="w-22 h-22 block mx-auto"
                    src={pokemon.sprites.front_default || ""}
                />
            )}
            <p className="block">{name}</p>
            <p>{pokemon.order < 10 ? "#00" + pokemon.order : pokemon.order}</p>
            <PokemnCardTypes types={pokemon?.types} />
            {error && <p> "No sprite"</p>}
        </li>
    );
}

export default PokeCard;
