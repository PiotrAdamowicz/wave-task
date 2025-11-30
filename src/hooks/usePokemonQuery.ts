import { getPokemonByType, getPokemonSprite } from "@/lib/fetchFunctions";
import type { Pokemon } from "@/types/Pokemon";
import { useQuery } from "@tanstack/react-query";

export type PokeListItemType = {
    name: string;
    url: string;
};

export const usePokemonListQuery = (params?: string) => {
    const query = useQuery<PokeListItemType[], Error>({
        queryKey: ["pokemons", params],
        queryFn: () => getPokemonByType({ params }),
    });

    return query;
};

export const usePokemonQuery = (url: string) => {
    const query = useQuery<Pokemon, Error>({
        queryKey: ["sprite", url],
        queryFn: () => getPokemonSprite({ url }),
    });

    return query;
};
