import { State } from "./state.js";

export async function commandHelp(state: State) {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:");
    console.log(" ");
    for(const key in state.commands) {
        console.log(`${key}: ${state.commands[key].description}`);
    }
}