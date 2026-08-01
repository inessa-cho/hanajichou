export type KanjiWord = {
  word: string;
  reading: string;
  meaning: string;
};

export type KanjiExample = {
  japanese: string;
  reading: string;
  korean: string;
};

export type Kanji = {
  id: string;
  kanji: string;
  level: "N4" | "N3";
  koreanMeaning: string;
  onyomi: string[];
  kunyomi: string[];
  words: KanjiWord[];
  examples: KanjiExample[];
};
