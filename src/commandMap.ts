import { ShallowLocations } from "./pokeapi";
import { State } from "./state";

export async function commandMap(state: State) {
    if (state.nextLocationsURL) {
        const res: ShallowLocations = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
        state.nextLocationsURL = res.next;
        state.prevLocationsURL = res.previous;
        for (let i = 0; i < res.results.length; i++) {
            const res1 = await state.pokeAPI.fetchLocation(res.results[i].url)
            console.log(res1.areas?.[0]?.name ?? "wow");
        }
    }
}