import { State } from "./state";

export async function commandInspect(state: State, ...args: string[]) {
    const caught = state.pokedex[args[1]];
    if(caught){
        const res = await state.pokeAPI.fetchInfo(args[1]);
        console.log("Name:", res.name);
        console.log("Height:", res.height);
        console.log("Weight:", res.weight);
        console.log("Stats:");
        for(const stat of res.stats){
            console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
        }
        console.log("Types:");
        for(const type of res.types) {
            console.log(`  -${type.type.name}`)
        }
    }else{
        console.log("you have not caught that pokemon");
    }
}