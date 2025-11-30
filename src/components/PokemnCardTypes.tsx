import type { PokemonPastType } from "@/types/Pokemon";

function PokemnCardTypes(props: PokemonPastType) {
    const { types } = props;

    return (
        <div className="flex mx-12 justify-center gap-4">
            {types.map(({ type }) => (
                <div key={type.name}>{type.name}</div>
            ))}
        </div>
    );
}

export default PokemnCardTypes;
