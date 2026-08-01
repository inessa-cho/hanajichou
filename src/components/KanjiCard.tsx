import { useRef, useState } from "react";
import { Heart, ChevronLeft, ChevronRight, PenLine } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { Kanji } from "@/data/kanji";
import { useFavorites } from "@/hooks/useFavorites";

function LargeKanji({ char }: { char: string }) {
  return (
    <div className="relative flex items-center justify-center py-4">
      <div
        className="absolute inset-x-6 bottom-6 top-6 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(31,41,38,0.10), transparent 70%)",
        }}
        aria-hidden
      />

      <span
        className="select-none font-yuji leading-none text-[color:var(--sumi)]"
        style={{ fontSize: "min(58vw, 15rem)" }}
      >
        {char}
      </span>
    </div>
  );
}

function Reading({ kanji }: { kanji: Kanji }) {
  const primary = kanji.kunyomi[0] ?? kanji.onyomi[0] ?? "";

  return (
    <div className="text-center">
      <p className="font-serif-jp text-lg tracking-[0.35em] text-[color:var(--sumi)]/85">
        {[...kanji.onyomi, ...kanji.kunyomi].join("・")}
      </p>

      <p className="mt-2 font-serif-kr text-sm text-[color:var(--muted-ink)]">
        {kanji.koreanMeaning}
      </p>

      <p className="mt-1 text-[10px] tracking-[0.3em] text-[color:var(--sakura-deep)]">
        JLPT {kanji.level}
      </p>

      {primary && <span className="sr-only">주요 읽기 {primary}</span>}
    </div>
  );
}

function ReadingsDetail({ kanji }: { kanji: Kanji }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="rounded-xl border border-[color:var(--sumi)]/10 bg-white/40 p-3">
        <p className="text-[10px] tracking-[0.3em] text-[color:var(--muted-ink)]/70">
          音読 · 음독
        </p>

        <p className="mt-2 font-serif-jp text-base text-[color:var(--sumi)]">
          {kanji.onyomi.length ? kanji.onyomi.join(" / ") : "—"}
        </p>
      </div>

      <div className="rounded-xl border border-[color:var(--sumi)]/10 bg-white/40 p-3">
        <p className="text-[10px] tracking-[0.3em] text-[color:var(--muted-ink)]/70">
          訓読 · 훈독
        </p>

        <p className="mt-2 font-serif-jp text-base text-[color:var(--sumi)]">
          {kanji.kunyomi.length ? kanji.kunyomi.join(" / ") : "—"}
        </p>
      </div>
    </div>
  );
}

function Words({ words }: { words: Kanji["words"] }) {
  return (
    <div className="space-y-2">
      <p className="text-[10px] tracking-[0.3em] text-[color:var(--muted-ink)]/70">
        代表語 · 대표 단어
      </p>

      <ul className="divide-y divide-[color:var(--sumi)]/8 rounded-xl border border-[color:var(--sumi)]/10 bg-white/40">
        {words.map((word) => (
          <li
            key={`${word.word}-${word.reading}`}
            className="flex items-baseline justify-between gap-3 px-3 py-2.5"
          >
            <div className="min-w-0">
              <p className="font-serif-jp text-lg text-[color:var(--sumi)]">
                {word.word}
              </p>

              <p className="mt-0.5 font-serif-jp text-xs text-[color:var(--muted-ink)]">
                {word.reading}
              </p>
            </div>

            <p className="shrink-0 font-serif-kr text-sm text-[color:var(--sumi)]/80">
              {word.meaning}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function highlight(text: string, char: string) {
  const parts = text.split(char);

  return parts.map((part, index) => (
    <span key={`${part}-${index}`}>
      {part}

      {index < parts.length - 1 && (
        <span className="text-[color:var(--sakura-deep)]">{char}</span>
      )}
    </span>
  ));
}

function Examples({ kanji }: { kanji: Kanji }) {
  return (
    <div className="space-y-3">
      <p className="text-[10px] tracking-[0.3em] text-[color:var(--muted-ink)]/70">
        例文 · 예문
      </p>

      {kanji.examples.map((example, index) => (
        <blockquote
          key={`${example.japanese}-${index}`}
          className="rounded-xl border border-[color:var(--sumi)]/10 bg-white/40 px-4 py-3"
        >
          <p className="font-serif-jp text-base leading-relaxed text-[color:var(--sumi)]">
            {highlight(example.japanese, kanji.kanji)}
          </p>

          <p className="mt-1.5 font-serif-jp text-xs leading-relaxed text-[color:var(--muted-ink)]">
            {example.reading}
          </p>

          <p className="mt-2 font-serif-kr text-sm leading-relaxed text-[color:var(--sumi)]/85">
            {example.korean}
          </p>
        </blockquote>
      ))}
    </div>
  );
}

function isInteractiveElement(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) {
    return false;
  }

  return Boolean(
    target.closest(
      "button, a, input, textarea, select, [role='button'], [data-no-swipe]",
    ),
  );
}

export function KanjiCard({
  list,
  index,
  onPrev,
  onNext,
  header,
}: {
  list: Kanji[];
  index: number;
  onPrev: () => void;
  onNext: () => void;
  header?: React.ReactNode;
}) {
  const kanji = list[index];
  const { isFav, toggle } = useFavorites();

  const startX = useRef<number | null>(null);
  const currentX = useRef<number | null>(null);
  const [translateX, setTranslateX] = useState(0);

  if (!kanji) {
    return null;
  }

  const fav = isFav(kanji.id);

  const resetSwipe = () => {
    startX.current = null;
    currentX.current = null;
    setTranslateX(0);
  };

  const onTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (isInteractiveElement(event.target)) {
      resetSwipe();
      return;
    }

    const touch = event.touches[0];

    if (!touch) {
      resetSwipe();
      return;
    }

    startX.current = touch.clientX;
    currentX.current = touch.clientX;
    setTranslateX(0);
  };

  const onTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    if (startX.current == null) {
      return;
    }

    const touch = event.touches[0];

    if (!touch) {
      return;
    }

    currentX.current = touch.clientX;

    const distance = touch.clientX - startX.current;

    if (Math.abs(distance) < 10) {
      setTranslateX(0);
      return;
    }

    setTranslateX(distance);
  };

  const onTouchEnd = () => {
    if (startX.current == null || currentX.current == null) {
      resetSwipe();
      return;
    }

    const distance = currentX.current - startX.current;

    if (distance < -60) {
      onNext();
    } else if (distance > 60) {
      onPrev();
    }

    resetSwipe();
  };

  const onTouchCancel = () => {
    resetSwipe();
  };

  const handleFavoriteClick = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    event.preventDefault();
    event.stopPropagation();
    toggle(kanji.id);
  };

  return (
    <div className="relative flex flex-col">
      {header && <div className="px-5 pt-4">{header}</div>}

      <div
        className="px-2 transition-transform duration-150"
        style={{ transform: `translateX(${translateX * 0.35}px)` }}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchCancel}
      >
        <div className="relative mx-3 mt-2 rounded-3xl border border-[color:var(--sumi)]/10 bg-[color:var(--washi)]/70 px-4 pb-6 pt-2 shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_20px_40px_-30px_rgba(31,41,38,0.3)]">
          <button
            type="button"
            data-no-swipe
            aria-label={fav ? "즐겨찾기 해제" : "즐겨찾기 추가"}
            aria-pressed={fav}
            onPointerDown={(event) => {
              event.stopPropagation();
            }}
            onTouchStart={(event) => {
              event.stopPropagation();
            }}
            onTouchEnd={(event) => {
              event.stopPropagation();
            }}
            onClick={handleFavoriteClick}
            className="absolute right-3 top-3 z-20 flex h-11 w-11 touch-manipulation items-center justify-center rounded-full text-[color:var(--sakura-deep)] transition-transform active:scale-95"
          >
            <Heart
              className={`h-5 w-5 transition-all ${
                fav
                  ? "fill-[color:var(--sakura-deep)]"
                  : "fill-transparent"
              }`}
            />
          </button>

          <LargeKanji char={kanji.kanji} />
          <Reading kanji={kanji} />

          <div className="mt-6 space-y-5">
            <ReadingsDetail kanji={kanji} />
            <Words words={kanji.words} />
            <Examples kanji={kanji} />

            <Link
              to="/write"
              search={{ id: kanji.id }}
              data-no-swipe
              className="mt-2 flex min-h-[44px] w-full touch-manipulation items-center justify-center gap-2 rounded-xl border border-[color:var(--sumi)]/20 bg-[color:var(--sumi)]/[0.03] text-sm font-serif-kr text-[color:var(--sumi)] active:bg-[color:var(--sakura-soft)]"
            >
              <PenLine className="h-4 w-4" />
              손으로 따라 쓰기
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between px-6">
        <button
          type="button"
          data-no-swipe
          onClick={onPrev}
          aria-label="이전"
          className="flex h-11 w-11 touch-manipulation items-center justify-center rounded-full border border-[color:var(--sumi)]/15 bg-white/50 text-[color:var(--sumi)] active:bg-[color:var(--sakura-soft)]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <span className="font-serif-jp text-xs tracking-[0.3em] text-[color:var(--muted-ink)]/70">
          {index + 1} / {list.length}
        </span>

        <button
          type="button"
          data-no-swipe
          onClick={onNext}
          aria-label="다음"
          className="flex h-11 w-11 touch-manipulation items-center justify-center rounded-full border border-[color:var(--sumi)]/15 bg-white/50 text-[color:var(--sumi)] active:bg-[color:var(--sakura-soft)]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
