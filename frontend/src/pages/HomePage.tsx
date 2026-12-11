import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { SearchBar } from "../components/SearchBar";
import SearchSuggestions from "../components/SearchSuggestions";
import QuestList from "../components/QuestList";
import Error from "../components/Error";
import { useSideQuests } from "../hooks/useSideQuests";

import styles from "./HomePage.module.css";

export function HomePage() {
  const searchPlaceholders = [
    "Where would you like to go?",
    "Discover a hidden gem...",
    "Explore somewhere unexpected...",
    "Search for a local favorite...",
    "Where will your next adventure begin?",
    "This is your time to shine...",
    "Type, find, decide and make new memories...",
    "Type you dream destination...",
  ];

  const [query, setQuery] = useState<string>("");
  const [placeholder] = useState(() => {
    return searchPlaceholders[
      Math.floor(Math.random() * searchPlaceholders.length)
    ];
  });
  const navigate = useNavigate();

  const handleSearch = (searchTerm: string) => {
    const trimmed = searchTerm.trim();
    if (!trimmed) return;

    navigate(`/search?text=${encodeURIComponent(trimmed)}`);
  };

  const { data, isLoading, error } = useSideQuests();

  return (
    <>
      <main>
        <section className={styles.hero}>
          <h1 className="heading-primary">
            Your next side quest is one search away
          </h1>

          <SearchBar
            value={query}
            onChange={setQuery}
            onSearch={handleSearch}
            placeholder={placeholder}
            className={styles.heroSearch}
          />

          <SearchSuggestions />
        </section>

        <div className="container">
          {error ? (
            <Error error={error} />
          ) : (
            <>
              <QuestList quests={data?.content ?? []} isLoading={isLoading} />
              <NavLink className={styles.link} to="/explore">
                Explore all
              </NavLink>
            </>
          )}
        </div>
      </main>

      <footer className="container--footer"></footer>
    </>
  );
}
