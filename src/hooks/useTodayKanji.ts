import { KANJI_DATA, type Kanji } from "@/data/kanji";

// Deterministic "today's 5" picked from the full data by day-of-year seed.
export function getTodayKanji(): Kanji[] {
  const today = new Date();
  const start = new Date(today.getFullYear(), 0, 0);
  const diff = today.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));

  const seeded = [...KANJI_DATA];
  // Fisher-Yates with seeded rng
  let seed = dayOfYear * 9301 + 49297;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  for (let i = seeded.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [seeded[i], seeded[j]] = [seeded[j], seeded[i]];
  }
  return seeded.slice(0, 5);
}
