import { useEffect, useState } from "react";
import { getCategories, type Category } from "../client/categories";

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    async function fetchCategories() {
      try {
        const result = await getCategories();
        if (!isCancelled) {
          setCategories(result);
        }
      } catch (error) {
        if (!isCancelled) {
          setError(
            error instanceof Error
              ? error.message
              : "Failed to fetch categories.",
          );
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchCategories();

    return () => {
      isCancelled = true;
    };
  }, []);

  return { categories, isLoading, error };
}
