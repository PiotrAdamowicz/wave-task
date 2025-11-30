import type { NamedAPIResourceList } from "@/types/Common";

const baseUrl = "https://pokeapi.co/api/v2/";

type GetPokemonByTypeParams = {
    params?: string;
    offset?: number;
    limit?: number;
};

type GetPokemonSprite = {
    url?: URL | RequestInfo;
};

export const getPokemonByType = async ({
    params,
    offset = 0,
    limit = 24,
}: GetPokemonByTypeParams): Promise<any[]> => {
    const slug = "pokemon/";

    const response = await fetch(
        baseUrl + slug + `?offset=${offset}&limit=${limit}/` + params
    );
    const data = await response.json();
    return data.results as NamedAPIResourceList[];
};

export const getPokemonSprite = async ({
    url,
}: GetPokemonSprite): Promise<any> => {
    if (!url) return new Error("No url provided");

    const response = await fetch(url);
    const data = await response.json();

    return data.results as NamedAPIResourceList[];
};
