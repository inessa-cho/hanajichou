import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { KANJI_DATA } from "@/data/kanji";
import { useFavorites } from "@/hooks/useFavorites";
import { useHydrated } from "@/hooks/useHydrated";

export const Route = createFileRoute("/favorites")({
  head: () => ({
    meta: [
      { title: "花字帖 · 즐겨찾기" },
      { name: "description", content: "마음에 남은 한자를 모아 두는 자리." },
    ],
  }),
  component: FavoritesPage,
});

function FavoritesPage() {
  const hydrated = useHydrated();
  const { favs, toggle } = useFavorites();
  const items = KANJI_DATA.filter((k) => favs.includes(k.id));

  return (
    <div className="px-5 pb-8 pt-5">
      <header className="mb-6">
        <p className="text-[10px] tracking-[0.4em] text-[color:var(--muted-ink)]/70">
          お気に入り
        </p>
        <h1 className="mt-1 font-yuji text-3xl leading-none text-[color:var(--sumi)]">
          즐겨찾기
        </h1>
      </header>

      {!hydrated ? null : items.length === 0 ? (
        <div className="mt-20 text-center">
          <p className="font-yuji text-6xl text-[color:var(--sakura)]/70">♡</p>
          <p className="mt-6 font-serif-kr text-sm text-[color:var(--muted-ink)]">
            마음에 남은 한자를 모아 보세요.
          </p>
          <Link
            to="/list"
            className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full border border-[color:var(--sumi)]/20 px-5 text-xs tracking-widest text-[color:var(--sumi)]"
          >
            목록으로 가기
          </Link>
        </div>
      ) : (
        <ul className="grid grid-cols-3 gap-3">
          {items.map((k) => (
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
                  {k.kunyomi[0] ?? k.onyomi[0]}
                </p>
                <p className="mt-0.5 font-serif-kr text-[11px] text-[color:var(--sumi)]/80 truncate">
                  {k.koreanMeaning}
                </p>
              </Link>
              <button
                aria-label="즐겨찾기 해제"
                onClick={() => toggle(k.id)}
                className="absolute right-1 top-1 flex h-8 w-8 items-center justify-center rounded-full text-[color:var(--sakura-deep)]"
              >
                <Heart className="h-3.5 w-3.5 fill-[color:var(--sakura-deep)]" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
