import React, { type ChangeEvent, type SubmitEvent } from "react";
import styles from "./SearchBar.module.css";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch?: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  onSearch,
  placeholder = "Search...",
  className = "",
}) => {
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch?.(value);
  };

  return (
    <form
      className={`${styles.searchBar} ${className}`.trim()}
      onSubmit={handleSubmit}
    >
      <span className="material-symbols-outlined" aria-hidden="true">
        search
      </span>
      <input
        type="search"
        className={styles.input}
        placeholder={placeholder}
        aria-label={placeholder}
        value={value}
        onChange={handleInputChange}
      />
      {onSearch && (
        <button className={styles.submit} aria-label="Search" type="submit">
          Search
        </button>
      )}
    </form>
  );
};
