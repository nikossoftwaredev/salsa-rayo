import type { Song } from "@/types/song";
import { laVidaEsUnCarnaval } from "./la-vida-es-un-carnaval";
import { rebelion } from "./rebelion";
import { unSuenoYNadaMas } from "./un-sueno-y-nada-mas";

/** To add a song: create its file next to this one and list it here */
export const SONGS: Song[] = [rebelion, unSuenoYNadaMas, laVidaEsUnCarnaval];
