// Starts a game with the EmulatorJS player in data/ (data/loader.js + data/src).
// The copy of this site that was uploaded had no engines/ folder, so this file was written again from the way
// assets/play.js and assets/common.js use it. Licence: GNU GPL v3, like the rest of EmulatorJS.
import { isAvailable, preferredCore } from "../assets/common.js";
import { labelFor } from "../assets/detect.js";

export const info = { id: "emulatorjs", name: "EmulatorJSMod" };

export function supports(system) {
    return isAvailable(system) ? { ok: true } : { ok: false, reason: `The emulator core for ${labelFor(system)} is not installed in data/cores/.` };
}

export async function launch({ container, game, options = {}, onExit }) {
    const set = (name, value) => { if (value !== undefined && value !== null) window["EJS_" + name] = value; };
    set("player", container);
    set("pathtodata", "data/");
    set("gameUrl", typeof game.rom === "string" ? new URL(game.rom, document.baseURI).href : game.rom);
    set("gameName", game.name.replace(/\.[^.]*$/, ""));
    set("core", game.core || (preferredCore && preferredCore(game.system)) || game.system);
    set("biosUrl", game.bios);
    set("gamePatchUrl", game.patch);
    set("startOnLoaded", true);
    set("threads", !!options.threads && !!window.SharedArrayBuffer);
    set("DEBUG_XX", !!options.debug);
    if (options.cache === false) set("cacheConfig", { enabled: false });
    if (options.mode) set("browserMode", options.mode === "mobile" ? 1 : options.mode === "desktop" ? 2 : undefined);
    if (options.depth25) set("depth25", true);
    if (options.kiosk) set("kiosk", true);
    if (options.kioskVolume !== undefined) set("volume", options.kioskVolume);
    if (onExit) set("onExit", onExit);
    await new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "data/loader.js";
        script.onload = resolve;
        script.onerror = () => reject(new Error("data/loader.js did not load"));
        document.body.appendChild(script);
    });
    return { hints: "F1 settings · F2 save · F4 load · F11 full screen" };
}
