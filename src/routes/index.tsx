import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { KanjiCard } from "@/components/KanjiCard";
import { getTodayKanji } from "@/hooks/useTodayKanji";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "花字帖 · 오늘의 한자" },
      {
        name: "description",
        content:
          "화지 위 붓으로 쓴 듯한 JLPT N4~N3 한자 감상 앱. 오늘의 한자 다섯 자를 조용히 만나 보세요.",
      },
      { property: "og:title", content: "花字帖 · 오늘의 한자" },
      {
        property: "og:description",
        content: "일본 서예 감성으로 감상하는 JLPT N4~N3 한자 학습 노트.",
      },
    ],
  }),
  component: TodayPage,
});

function TodayPage() {
  const today = useMemo(() => getTodayKanji(), []);
  const [i, setI] = useState(0);

  const prev = () => setI((v) => (v - 1 + today.length) % today.length);
  const next = () => setI((v) => (v + 1) % today.length);

  return (
    <KanjiCard
      list={today}
      index={i}
      onPrev={prev}
      onNext={next}
      header={
        <div className="flex items-baseline justify-between">
          <div>
            <p className="font-yuji text-2xl leading-none text-[color:var(--sumi)]">
              花字帖
            </p>
            <p className="mt-1 font-serif-jp text-[10px] tracking-[0.4em] text-[color:var(--muted-ink)]/70">
              はな じ ちょう
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] tracking-[0.35em] text-[color:var(--muted-ink)]/70">
              今日の漢字
            </p>
            <p className="mt-1 font-serif-jp text-sm text-[color:var(--sumi)]">
              {i + 1} / {today.length}
            </p>
          </div>
        </div>
      }
    />
  );
}
