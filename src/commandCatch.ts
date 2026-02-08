import { State } from "./state";

export async function commandCatch(state: State, ...args: string[]){
    console.log(`Throwing a Pokeball at ${args[1]}...`);
    const caught = await state.pokeAPI.fetchCatch(args[1]);
    if(caught){
        state.pokedex = {
            ...state.pokedex,
            [args[1]]: args[1], 
        }
        console.log(`${args[1]} was caught!`);
    }else{
        console.log(`${args[1]} escaped!`);
    }
}