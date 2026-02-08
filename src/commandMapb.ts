import { ShallowLocations } from "./pokeapi";
import { State } from "./state";

export async function commandMapB(state: State) {
    try {
        if (state.prevLocationsURL) {
            const res: ShallowLocations = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
            state.nextLocationsURL = res.next;
            state.prevLocationsURL = res.previous;
            for (let i = 0; i < res.results.length; i++) {
                console.log(res.results[i].name);
            }
        } else {
            console.log("you're on the first page");
        }
    }catch(err){
        console.log(err);
    }
}