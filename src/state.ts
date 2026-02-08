import { createInterface, type Interface } from "readline";
import { getCommands } from "./register.js";
import { PokeAPI } from "./pokeapi.js";
import { StringifyOptions } from "querystring";

export type State = {
    rl: Interface;
    commands: Record<string, CLICommand>;
    pokeAPI: PokeAPI;
    nextLocationsURL: string | null;
    prevLocationsURL: string | null; 
    pokedex: Record<string, string>
}

export function intiState(): State {
    return {
        rl: createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: "Pokedex > ",
            terminal: true,
        }),
        commands: getCommands(),
        pokeAPI: new PokeAPI(),
        nextLocationsURL: "https://pokeapi.co/api/v2/location",
        prevLocationsURL: null,
        pokedex: {},
    }
}

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...arge: string[]) => Promise<void>;
}