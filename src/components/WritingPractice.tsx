import { useRef, useEffect, useState } from "react";
import { Eraser, RotateCcw, Maximize2 } from "lucide-react";

/**
 * Free-form finger writing canvas. No stroke-order data, no scoring.
 * The kanji is shown behind the canvas as a reference guide.
 * Structure is split so KanjiVG or similar SVG stroke data can later
 * be dropped into <StrokeViewer /> without touching the drawing logic.
 */

/** Guide lines (米-style) drawn behind canvas. */
function GuideLines() {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full text-[color:var(--sumi)]/15"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.3"
      strokeDasharray="1.2 1.6"
    >
      <line x1="50" y1="0" x2="50" y2="100" />
      <line x1="0" y1="50" x2="100" y2="50" />
      <line x1="0" y1="0" x2="100" y2="100" />
      <line x1="100" y1="0" x2="0" y2="100" />
      <rect x="0.2" y="0.2" width="99.6" height="99.6" strokeDasharray="0" strokeWidth="0.4" />
    </svg>
  );
}

/** Reference kanji shown behind the canvas. Later swap for KanjiVG data. */
export function StrokeViewer({ kanji }: { kanji: string }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 flex items-center justify-center select-none"
      aria-hidden
      style={{ color: "rgba(31,41,38,0.13)" }}
    >
      <span
        className="font-yuji"
        style={{ fontSize: "min(72vw, 20rem)", lineHeight: 1 }}
      >
        {kanji}
      </span>
    </div>
  );
}

export function WritingPractice({ kanji }: { kanji: string }) {
  const [showReference, setShowReference] = useState(true);
  const [nonce, setNonce] = useState(0);

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="relative aspect-square w-full max-w-[380px] overflow-hidden rounded-2xl border border-[color:var(--sumi)]/15 bg-[color:var(--washi)] shadow-[0_2px_20px_-8px_rgba(31,41,38,0.15)]">
        <GuideLines />
        {showReference && <StrokeViewer kanji={kanji} />}
        <DrawingCanvasFresh key={nonce} />
      </div>

      <div className="flex w-full max-w-[380px] items-center justify-between gap-2">
        <button
          onClick={() => setNonce((n) => n + 1)}
          className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[color:var(--sumi)]/15 bg-white/60 px-3 text-sm text-[color:var(--sumi)] active:bg-[color:var(--sakura-soft)]"
        >
          <Eraser className="h-4 w-4" /> 지우기
        </button>
        <button
          onClick={() => setNonce((n) => n + 1)}
          className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[color:var(--sumi)]/15 bg-white/60 px-3 text-sm text-[color:var(--sumi)] active:bg-[color:var(--sakura-soft)]"
        >
          <RotateCcw className="h-4 w-4" /> 처음부터
        </button>
        <button
          onClick={() => setShowReference((v) => !v)}
          className={`flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-3 text-sm transition-colors ${
            showReference
              ? "bg-[color:var(--sumi)] text-[color:var(--washi)]"
              : "border border-[color:var(--sumi)]/15 bg-white/60 text-[color:var(--sumi)]"
          }`}
        >
          <Maximize2 className="h-4 w-4" /> 참고
        </button>
      </div>
      <p className="text-center text-xs text-[color:var(--muted-ink)]/70">
        획순 판정이나 채점은 없습니다. 붓 가는 대로, 조용히 따라 써 보세요.
      </p>
    </div>
  );
}

/** Isolated drawing surface. Remounted (via key) to clear. */
function DrawingCanvasFresh() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ratio = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(ratio, ratio);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#1F2926";
    ctx.lineWidth = 9;
  }, []);

  const pos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };
  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    last.current = pos(e);
  };
  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx || !last.current) return;
    const p = pos(e);
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last.current = p;
  };
  const onUp = () => {
    drawing.current = false;
    last.current = null;
  };

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onPointerLeave={onUp}
      className="absolute inset-0 h-full w-full touch-none"
    />
  );
}
