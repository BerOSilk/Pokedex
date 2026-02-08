import { Cache } from "./pokecache.js";
import { test, expect } from "vitest";

test.concurrent.each([
    {
        key: "https://pokeapi.co/api/v2/location",
        val: `canalave-city-area
eterna-city-area
pastoria-city-area
sunyshore-city-area
sinnoh-pokemon-league-area
oreburgh-mine-1f
valley-windworks-area
eterna-forest-area
fuego-ironworks-area
mt-coronet-1f-route-207
great-marsh-area-1
solaceon-ruins-2f
sinnoh-victory-road-1f
ravaged-path-area
oreburgh-gate-1f
stark-mountain-area
wow
turnback-cave-pillar-1
snowpoint-temple-1f
wayward-cave-1f`,
        interval: 1000,
    },
])("Test Caching $interval ms", async ({ key, val, interval }) => {
    const cache = new Cache(interval);
    cache.add(key, val);
    const cahced = cache.get(key);
    expect(cahced).toBe(val);

    await new Promise((resolve) => setTimeout(resolve, interval + 100));
    const reaped = cache.get(key);
    expect(reaped).toBe(undefined);
});