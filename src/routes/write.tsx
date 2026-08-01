import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { KANJI_DATA } from "@/data/kanji";
import { WritingPractice } from "@/components/WritingPractice";
import { ChevronDown } from "lucide-react";

const searchSchema = z.object({
  id: z.string().optional(),
});

export const Route = createFileRoute("/write")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "花字帖 · 쓰기 연습" },
      {
        name: "description",
        content: "손가락으로 조용히 한자를 따라 써 보는 연습 화면.",
      },
    ],
  }),
  component: WritePage,
});

function WritePage() {
  const { id } = Route.useSearch();
  const navigate = useNavigate();
  const initial = KANJI_DATA.find((k) => k.id === id) ?? KANJI_DATA[0];
  const [selected, setSelected] = useState(initial);
  const [open, setOpen] = useState(false);

  const choose = (nextId: string) => {
    const k = KANJI_DATA.find((x) => x.id === nextId);
    if (!k) return;
    setSelected(k);
    setOpen(false);
    navigate({ to: "/write", search: { id: nextId } });
  };

  return (
    <div className="px-5 pb-8 pt-5">
      <header className="mb-4">
        <p className="text-[10px] tracking-[0.4em] text-[color:var(--muted-ink)]/70">
          書 · 쓰기
        </p>
        <h1 className="mt-1 font-yuji text-3xl leading-none text-[color:var(--sumi)]">
          한자 따라쓰기
        </h1>
      </header>

      <div className="relative mb-5">
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex min-h-[44px] w-full items-center justify-between rounded-xl border border-[color:var(--sumi)]/15 bg-white/60 px-4 text-sm text-[color:var(--sumi)]"
        >
          <span className="flex items-center gap-3">
            <span className="font-yuji text-2xl">{selected.kanji}</span>
            <span className="font-serif-kr text-xs text-[color:var(--muted-ink)]">
              {selected.koreanMeaning} · {selected.level}
            </span>
          </span>
          <ChevronDown className="h-4 w-4" />
        </button>
        {open && (
          <div className="absolute z-20 mt-2 max-h-[240px] w-full overflow-y-auto rounded-xl border border-[color:var(--sumi)]/15 bg-[color:var(--washi)] shadow-lg">
            {KANJI_DATA.map((k) => (
              <button
                key={k.id}
                onClick={() => choose(k.id)}
                className="flex w-full items-center justify-between px-4 py-2.5 text-left hover:bg-[color:var(--sakura-soft)]"
              >
                <span className="flex items-center gap-3">
                  <span className="font-yuji text-xl text-[color:var(--sumi)]">
                    {k.kanji}
                  </span>
                  <span className="font-serif-kr text-xs text-[color:var(--muted-ink)]">
                    {k.koreanMeaning}
                  </span>
                </span>
                <span className="text-[10px] tracking-widest text-[color:var(--sakura-deep)]">
                  {k.level}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      <WritingPractice kanji={selected.kanji} />
    </div>
  );
}
