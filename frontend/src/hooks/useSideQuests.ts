import { useEffect, useState } from "react";
import {
  getSideQuests,
  type SideQuestFilters,
  type SideQuestPage,
} from "../client/sideQuests";

export function useSideQuests(options: SideQuestFilters = {}) {
  const [data, setData] = useState<SideQuestPage | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const text = options.text ?? "";
  const page = options.page ?? 0;
  const size = options.size ?? 10;
  const categoryIdsKey = (options.categoryIds ?? []).join(",");

  useEffect(() => {
    let isCancelled = false;

    async function fetchQuests() {
      setIsLoading(true);
      setError(null);

      try {
        const result = await getSideQuests({
          text,
          categoryIds: categoryIdsKey
            ? categoryIdsKey.split(",").map(Number)
            : [],
          page,
          size,
        });

        if (!isCancelled) {
          setData(result);
        }
      } catch (err) {
        if (!isCancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load side quests.",
          );
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchQuests();

    return () => {
      isCancelled = true;
    };
  }, [text, categoryIdsKey, page, size]);

  return { data, isLoading, error };
}
