import { Link } from "react-router-dom";
import styles from "./SearchSuggestions.module.css";

type SearchSuggestionProps = {
  categoryId?: number;
  icon: string;
  label: string;
};

export default function SearchSuggestion({
  categoryId,
  icon,
  label,
}: SearchSuggestionProps) {
  const to =
    categoryId !== undefined
      ? `/explore?categoryIds=${categoryId}`
      : `/explore?q=${encodeURIComponent(label)}`;

  return (
    <li>
      <Link className={styles.link} to={to}>
        <span
          className={`material-symbols-outlined ${styles.icon}`}
          aria-hidden="true"
        >
          {icon}
        </span>
        {label}
      </Link>
    </li>
  );
}
