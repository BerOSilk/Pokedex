import { State } from "./state";

export async function commandExplore(state: State, ...args: string[]){
    console.log("Exploring pastoria-city-area...");
    const res = await state.pokeAPI.fetchNames(args[1]);
    console.log("Found Pokemon:");
    for(let name of res) {
        console.log(` - ${name}`);
    }
}