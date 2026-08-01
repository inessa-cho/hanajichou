import { createFileRoute, useNavigate, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { KANJI_DATA } from "@/data/kanji";
import { KanjiCard } from "@/components/KanjiCard";

export const Route = createFileRoute("/kanji/$id")({
  loader: ({ params }) => {
    const idx = KANJI_DATA.findIndex((k) => k.id === params.id);
    if (idx < 0) throw notFound();
    return { idx };
  },
  head: ({ loaderData, params }) => {
    const k = loaderData ? KANJI_DATA[loaderData.idx] : undefined;
    const title = k ? `花字帖 · ${k.kanji} ${k.koreanMeaning}` : "花字帖";
    return {
      meta: [
        { title },
        {
          name: "description",
          content: k
            ? `${k.kanji} — ${k.koreanMeaning}. 음독 ${k.onyomi.join("/")}, 훈독 ${k.kunyomi.join("/")}.`
            : "한자 감상",
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="p-8 text-center font-serif-kr text-[color:var(--muted-ink)]">
      한자를 찾지 못했습니다.
    </div>
  ),
  errorComponent: ({ error, reset }) => (
    <div className="p-8 text-center">
      <p className="font-serif-kr text-[color:var(--muted-ink)]">{error.message}</p>
      <button onClick={reset} className="mt-4 rounded-full border px-4 py-2 text-sm">
        다시 시도
      </button>
    </div>
  ),
  component: KanjiDetail,
});

function KanjiDetail() {
  const { idx } = Route.useLoaderData();
  const navigate = useNavigate();
  const [i, setI] = useState<number>(idx);

  const list = KANJI_DATA;
  const prev = () => setI((v: number) => (v - 1 + list.length) % list.length);
  const next = () => setI((v: number) => (v + 1) % list.length);

  return (
    <KanjiCard
      list={list}
      index={i}
      onPrev={prev}
      onNext={next}
      header={
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate({ to: "/list" })}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[color:var(--sumi)] active:bg-[color:var(--sakura-soft)]"
            aria-label="뒤로"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <p className="font-serif-jp text-[10px] tracking-[0.35em] text-[color:var(--muted-ink)]/70">
            漢字 · {i + 1} / {list.length}
          </p>
          <span className="w-10" />
        </div>
      }
    />
  );
}
