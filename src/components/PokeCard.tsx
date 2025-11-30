import { usePokemonQuery } from "@/hooks/usePokemonQuery";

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
        <li>
            <p>{name}</p>
            <p>{pokemon && <img src={pokemon.sprites.front_default} />}</p>
            <p>{error && "No sprite"}</p>
            {error}
        </li>
    );
}

export default PokeCard;
