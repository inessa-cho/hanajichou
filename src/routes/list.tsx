import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Search, Heart } from "lucide-react";
import { KANJI_DATA } from "@/data/kanji";
import { useFavorites } from "@/hooks/useFavorites";

type Filter = "ALL" | "N4" | "N3" | "FAV";

export const Route = createFileRoute("/list")({
  head: () => ({
    meta: [
      { title: "花字帖 · 한자 목록" },
      {
        name: "description",
        content: "JLPT N4~N3 한자를 조용히 훑어보고 검색해 보세요.",
      },
    ],
  }),
  component: ListPage,
});

function ListPage() {
  const [filter, setFilter] = useState<Filter>("ALL");
  const [q, setQ] = useState("");
  const { isFav, toggle } = useFavorites();

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return KANJI_DATA.filter((k) => {
      if (filter === "N4" && k.level !== "N4") return false;
      if (filter === "N3" && k.level !== "N3") return false;
      if (filter === "FAV" && !isFav(k.id)) return false;
      if (!query) return true;
      const hay = [
        k.kanji,
        k.koreanMeaning,
        ...k.onyomi,
        ...k.kunyomi,
        ...k.words.map((w) => w.word + w.reading + w.meaning),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(query);
    });
  }, [filter, q, isFav]);

  return (
    <div className="px-5 pb-8 pt-5">
      <header className="mb-4">
        <p className="text-[10px] tracking-[0.4em] text-[color:var(--muted-ink)]/70">
          KANJI · 一覧
        </p>
        <h1 className="mt-1 font-yuji text-3xl leading-none text-[color:var(--sumi)]">
          한자 목록
        </h1>
      </header>

      <div className="relative mb-3">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[color:var(--muted-ink)]/60" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="한자 · かな · 한국어 뜻"
          className="h-11 w-full rounded-xl border border-[color:var(--sumi)]/15 bg-white/60 pl-9 pr-3 font-serif-kr text-sm text-[color:var(--sumi)] placeholder:text-[color:var(--muted-ink)]/50 focus:border-[color:var(--sakura-deep)]/60 focus:outline-none"
        />
      </div>

      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {(
          [
            ["ALL", "전체"],
            ["N4", "N4"],
            ["N3", "N3"],
            ["FAV", "즐겨찾기"],
          ] as [Filter, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`min-h-[36px] shrink-0 rounded-full border px-4 text-xs tracking-widest transition-colors ${
              filter === key
                ? "border-[color:var(--sumi)] bg-[color:var(--sumi)] text-[color:var(--washi)]"
                : "border-[color:var(--sumi)]/20 bg-white/50 text-[color:var(--sumi)]/80"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-16 text-center font-serif-kr text-sm text-[color:var(--muted-ink)]">
          해당하는 한자가 없습니다.
        </p>
      ) : (
        <ul className="grid grid-cols-3 gap-3">
          {filtered.map((k) => {
            const fav = isFav(k.id);
            return (
              <li key={k.id} className="relative">
                <Link
                  to="/kanji/$id"
                  params={{ id: k.id }}
                  className="block rounded-2xl border border-[color:var(--sumi)]/10 bg-[color:var(--washi)]/70 p-3 text-center shadow-[0_10px_20px_-18px_rgba(31,41,38,0.4)] active:bg-[color:var(--sakura-soft)]"
                >
                  <p className="font-yuji text-5xl leading-none text-[color:var(--sumi)]">
                    {k.kanji}
                  </p>
                  <p className="mt-2 font-serif-jp text-[11px] text-[color:var(--muted-ink)] truncate">
                    {(k.kunyomi[0] ?? k.onyomi[0] ?? "").toString()}
                  </p>
                  <p className="mt-0.5 font-serif-kr text-[11px] text-[color:var(--sumi)]/80 truncate">
                    {k.koreanMeaning}
                  </p>
                  <p className="mt-1 text-[9px] tracking-[0.25em] text-[color:var(--sakura-deep)]">
                    {k.level}
                  </p>
                </Link>
                <button
                  aria-label="즐겨찾기"
                  onClick={() => toggle(k.id)}
                  className="absolute right-1 top-1 flex h-8 w-8 items-center justify-center rounded-full text-[color:var(--sakura-deep)]"
                >
                  <Heart className={`h-3.5 w-3.5 ${fav ? "fill-[color:var(--sakura-deep)]" : ""}`} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
