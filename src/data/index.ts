import type { Kanji } from "./types";
import n4Data from "./kanji/n4.json";
import n3Data from "./kanji/n3.json";

export type { Kanji, KanjiWord, KanjiExample } from "./types";

export const KANJI_DATA: Kanji[] = [
  ...(n4Data as Kanji[]),
  ...(n3Data as Kanji[]),
];
