import { inspect } from "node:util";
import { commandCatch } from "./commandCatch.js";
import { commandExit } from "./commandExit.js";
import { commandExplore } from "./commandExplore.js";
import { commandHelp } from "./commandHelp.js";
import { commandMap } from "./commandMap.js";
import { commandMapB } from "./commandMapb.js";
import type { CLICommand } from "./state.js";
import { commandInspect } from "./commandInspect.js";
import { commandPokedex } from "./commandPokedex.js";



export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exit the pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Show the next Pokemon locations",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Show the previous Pokemon locations",
            callback: commandMapB,
        },
        explore: {
            name: "Explore",
            description: "Explore a location area",
            callback: commandExplore,
        },
        catch: {
            name: "Catch",
            description: "Catch a pokemon",
            callback: commandCatch,
        },
        inspect: {
            name: "Inspect",
            description: "Inspect a caught pokemon",
            callback: commandInspect,
        },
        pokedex: {
            name: "Pokedex",
            description: "Shows all pokemons you caught",
            callback: commandPokedex,
        }
    }
}





