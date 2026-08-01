import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { BottomNav } from "../components/BottomNav";
import { registerServiceWorker } from "../lib/registerSW";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <p className="font-yuji text-8xl text-[color:var(--sumi)]/80">迷</p>
        <h1 className="mt-4 font-serif-kr text-xl font-medium text-[color:var(--sumi)]">
          길을 잃었어요
        </h1>
        <p className="mt-2 font-serif-kr text-sm text-[color:var(--muted-ink)]">
          찾으시는 페이지가 없습니다.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full border border-[color:var(--sumi)]/20 bg-[color:var(--sumi)] px-6 py-3 text-sm font-serif-kr text-[color:var(--washi)]"
          >
            처음으로
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <p className="font-yuji text-7xl text-[color:var(--sumi)]/70">静</p>
        <h1 className="mt-4 font-serif-kr text-lg text-[color:var(--sumi)]">
          잠시 문제가 있었어요
        </h1>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-full border border-[color:var(--sumi)]/20 bg-[color:var(--sumi)] px-5 py-2.5 text-sm font-serif-kr text-[color:var(--washi)]"
          >
            다시 시도
          </button>
          <a
            href="/"
            className="rounded-full border border-[color:var(--sumi)]/20 bg-white/50 px-5 py-2.5 text-sm font-serif-kr text-[color:var(--sumi)]"
          >
            처음으로
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content:
          "width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover",
      },
      { title: "花字帖 · 하나지초 · JLPT N4~N3 한자 노트" },
      {
        name: "description",
        content:
          "화지와 먹, 벚꽃의 감성으로 감상하는 JLPT N4~N3 한자 학습 PWA. 오늘의 한자, 예문, 손가락 따라쓰기.",
      },
      { name: "author", content: "花字帖" },
      { name: "theme-color", content: "#F7F0E4" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "default" },
      { name: "apple-mobile-web-app-title", content: "花字帖" },
      { property: "og:title", content: "花字帖 · 하나지초" },
      {
        property: "og:description",
        content: "일본 서예 감성으로 감상하는 JLPT N4~N3 한자 학습 노트.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/icon-192.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Yuji+Syuku&family=Yuji+Boku&family=Noto+Serif+JP:wght@400;500;600&family=Noto+Serif+KR:wght@400;500;600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    registerServiceWorker();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="mx-auto flex min-h-screen w-full max-w-[430px] flex-col">
        <main className="flex-1 pb-[88px]">
          <Outlet />
        </main>
        <BottomNav />
      </div>
    </QueryClientProvider>
  );
}
