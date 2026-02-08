import { startREPL } from "./repl.js";
import { intiState } from "./state.js";

function main() {
    const state = intiState();
    startREPL(state);
}

main();