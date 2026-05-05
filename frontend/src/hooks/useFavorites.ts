import { useCallback, useEffect, useState } from "react";
import { getFavorites, toggleFavorite } from "@/lib/api";

export function useFavorites() {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    getFavorites()
      .then((data) => setIds(data.ids))
      .catch(() => setIds([]));
  }, []);

  const isFavorite = useCallback((id: string) => ids.includes(id), [ids]);
  const toggle = useCallback(
    async (id: string) => {
      const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
      setIds(next);
      try {
        const res = await toggleFavorite(id);
        setIds(res.ids);
      } catch {
        setIds(ids);
      }
    },
    [ids],
  );

  return { ids, isFavorite, toggle };
}
