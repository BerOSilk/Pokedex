import { getCommands } from "./register.js";
import { State } from "./state.js";


export async function startREPL(state: State) {
    console.log("Starting REPL...");
    state.rl.on("line", (input) => callback(state, input));
    state.rl.prompt();
}

async function callback(state: State, input: string) {
    if (input) {
        const words = cleanInput(input);
        await lookupCommand(state, words);
    }
    state.rl.prompt();
}

async function lookupCommand(state: State, words: string[]) {
    const commands = getCommands();
    const command = commands[words[0]];
    if(command) {
        await command.callback(state, ...words);
    }else{
        console.log("Unknown command");
    }
}

export function cleanInput(input: string): string[] {
    const words: string[] = input
        .toLowerCase()
        .trim()
        .split(" ");

    const res: string[] = [];

    words.forEach(w => {
        const temp = w.trim();
        if (temp !== "") {
            res.push(temp);
        }
    })

    return res;
}


