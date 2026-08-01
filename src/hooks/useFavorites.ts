import { useCallback, useEffect, useState } from "react";
import { getItem, setItem } from "@/lib/storage";

const KEY = "hanajichou:favorites";
const EVENT_NAME = "hanajichou:favorites-changed";

function readFavorites(): string[] {
  return getItem<string[]>(KEY, []);
}

function notifyFavoritesChanged(favorites: string[]) {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent<string[]>(EVENT_NAME, {
      detail: favorites,
    }),
  );
}

export function useFavorites() {
  const [favs, setFavs] = useState<string[]>([]);

  useEffect(() => {
    setFavs(readFavorites());

    const handleCustomEvent = (event: Event) => {
      const customEvent = event as CustomEvent<string[]>;
      setFavs(customEvent.detail ?? readFavorites());
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key === KEY) {
        setFavs(readFavorites());
      }
    };

    window.addEventListener(EVENT_NAME, handleCustomEvent);
    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener(EVENT_NAME, handleCustomEvent);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const toggle = useCallback((id: string) => {
    const current = readFavorites();

    const next = current.includes(id)
      ? current.filter((favoriteId) => favoriteId !== id)
      : [...current, id];

    setItem(KEY, next);
    setFavs(next);
    notifyFavoritesChanged(next);
  }, []);

  const isFav = useCallback(
    (id: string) => favs.includes(id),
    [favs],
  );

  return {
    favs,
    toggle,
    isFav,
  };
}
