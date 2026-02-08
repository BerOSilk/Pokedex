type CachEntry<T> = {
    createdAt: number;
    val: T;
}


export class Cache {
    #cache = new Map<string, CachEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;

    constructor(interval: number){
        this.#interval = interval;
        this.#startReapLoop();
    }

    add<T>(key: string, val: T) {
        this.#cache.set(key, {
            createdAt: Date.now(),
            val: val,
        });
    }

    get<T>(key: string){
        const cached = this.#cache.get(key);
        if(cached){
            return cached.val;
        }
        return undefined;
    }

    startReapLoop() {
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }

    #startReapLoop() {
        this.#reapIntervalId = setInterval(() => this.#reap(), this.#interval);
    }

    #reap(){
        const keys = this.#cache.keys();
        for(let key of keys) {
            const obj = this.#cache.get(key);
            if(obj && obj.createdAt < Date.now() - this.#interval){
                this.#cache.delete(key);
            }
        }
    }

}