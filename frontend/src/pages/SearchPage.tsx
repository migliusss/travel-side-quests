import styles from "./SearchPage.module.css";
import { useCategories } from "../hooks/useCategories";

export function SearchPage() {
  // Load categories to resolve `categoryIds` to names for display.
  const { categories, error: categoriesError } = useCategories();

  return <></>;
}
