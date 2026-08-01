import { Link, useLocation } from "@tanstack/react-router";
import { Sparkles, BookOpen, PenLine, Heart } from "lucide-react";

const items = [
  { to: "/", label: "오늘", icon: Sparkles },
  { to: "/list", label: "목록", icon: BookOpen },
  { to: "/write", label: "쓰기", icon: PenLine },
  { to: "/favorites", label: "즐겨찾기", icon: Heart },
] as const;

export function BottomNav() {
  const { pathname } = useLocation();
  return (
    <nav className="fixed bottom-0 inset-x-0 z-40 border-t border-[color:var(--sumi)]/10 bg-[color:var(--washi)]/95 backdrop-blur-md">
      <ul className="mx-auto flex max-w-[430px] items-stretch justify-around px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {items.map(({ to, label, icon: Icon }) => {
          const active =
            to === "/" ? pathname === "/" : pathname.startsWith(to);
          return (
            <li key={to} className="flex-1">
              <Link
                to={to}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-lg py-1 text-[11px] tracking-wide transition-colors ${
                  active
                    ? "text-[color:var(--sumi)]"
                    : "text-[color:var(--muted-ink)]/70"
                }`}
              >
                <Icon
                  className={`h-5 w-5 ${active ? "stroke-[1.75]" : "stroke-[1.25]"}`}
                />
                <span className="font-serif-jp">{label}</span>
                {active && (
                  <span className="mt-0.5 h-[3px] w-[3px] rounded-full bg-[color:var(--sakura-deep)]" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
