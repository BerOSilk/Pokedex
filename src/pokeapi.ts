import { Cache } from "./pokecache.js";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    private cache = new Cache(30000);

    constructor() { }

    async fetchLocations(pageURL: string): Promise<ShallowLocations> {
        try {
            const already = this.cache.get(pageURL);
            if (already) {
                return already;
            }
            const response = await fetch(`${pageURL ?? PokeAPI.baseURL}`, {
                method: "GET",
                mode: "cors",
            })
            const res = await response.json();
            this.cache.add(pageURL, res);
            return res;
        } catch (err) {
            console.log(err);
            return {
                count: 0,
                next: null,
                previous: null,
                results: [],
            }
        }
    }

    async fetchLocation(pageURL: string) {
        try {
            const already = this.cache.get(pageURL);
            if (already) {
                return already;
            }
            const response = await fetch(pageURL ?? PokeAPI.baseURL, {
                method: "GET",
                mode: "cors",
            });
            const res = await response.json();
            this.cache.add(pageURL, res);
            return res;
        } catch (err) {
            console.log(err);
            return {
                name: "",
                url: "",
            }
        }
    }

    async fetchNames(name: string) {
        try {
            const already = this.cache.get(PokeAPI.baseURL + "/location-area/" + name);
            if (already) {
                return already;
            }
            const response = await fetch(PokeAPI.baseURL + "/location-area/" + name, {
                method: "GET",
                mode: "cors",
            });
            const res = await response.json();
            this.cache.add(PokeAPI.baseURL + "/location-area/" + name, res);
            return res.pokemon_encounters.map((p: any) => p.pokemon.name);
        } catch (err) {
            console.log(err);
            return [];
        }
    }

    async fetchCatch(name: string) {
        try {
            const chance = Math.random();
            const already = this.cache.get(PokeAPI.baseURL + "/pokemon/" + name);
            if (already) {
                return (chance * already.base_experience) > 50;
            }
            const response = await fetch(PokeAPI.baseURL + "/pokemon/" + name, {
                method: "GET",
                mode: "cors",
            });
            const res = await response.json();
            this.cache.add(PokeAPI.baseURL + "/pokemon/" + name, res);
            return (chance * res.base_experience) > 50;   
        }catch(err){
            console.log(err);
            return false;
        }
    }

    async fetchInfo(name: string){
        const cached = this.cache.get(PokeAPI.baseURL + "/pokemon/" + name);
        return cached;
    }

}

export type ShallowLocations = {
    count: number;
    next: string | null;
    previous: string | null;
    results: Location[];
};

export type Location = {
    name: string;
    url: string;
};