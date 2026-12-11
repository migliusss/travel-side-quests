import SearchSuggestion from "./SearchSuggestion";
import { useCategories } from "../hooks/useCategories";
import Error from "./Error.tsx";
import styles from "./SearchSuggestions.module.css";

const CATEGORY_ICONS: Record<string, string> = {
  town: "location_city",
  nature: "nature",
  viewpoint: "panorama",
  museum: "museum",
  restaurant: "restaurant",
  cafe: "local_cafe",
  hiking: "hiking",
  beach: "beach_access",
  history: "fort",
};

const DEFAULT_ICON = "explore";

function getIconForCategory(name: string): string {
  if (!name) return DEFAULT_ICON;
  return CATEGORY_ICONS[name.toLocaleLowerCase().trim()] ?? DEFAULT_ICON;
}

export default function SearchSuggestionsList() {
  const { categories, isLoading, error } = useCategories();

  if (isLoading) {
    return null;
  }

  if (error) {
    return <Error error={error} />;
  }

  if (categories.length === 0) {
    return null;
  }

  return (
    <ul className={styles.list}>
      {categories.map((category) => (
        <SearchSuggestion
          key={category.id}
          categoryId={category.id}
          icon={getIconForCategory(category.name ?? "")}
          label={category.name ?? "Explore"}
        />
      ))}
    </ul>
  );
}
