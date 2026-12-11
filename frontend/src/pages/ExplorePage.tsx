import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SearchBar } from "../components/SearchBar";
import QuestList from "../components/QuestList";
import Error from "../components/Error";

import { useSideQuests } from "../hooks/useSideQuests";
import styles from "./ExplorePage.module.css";
import Pagination from "../components/Pagination";

export function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const textParam = searchParams.get("text") ?? "";
  const [inputValue, setInputValue] = useState(textParam);

  const pageParam = Number(searchParams.get("page"));
  const currentPage =
    Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;

  useEffect(() => {
    setInputValue(textParam);
  }, [textParam]);

  function buildSearchParams(text: string) {
    const nextParams = new URLSearchParams(searchParams);

    if (text) {
      nextParams.set("text", text);
    } else {
      nextParams.delete("text");
    }

    nextParams.delete("page");

    return nextParams;
  }

  function handleInputChange(newValue: string) {
    setInputValue(newValue);
  }

  function handleSearch(searchTerm: string) {
    const trimmedText = searchTerm.trim();

    setInputValue(trimmedText);

    setSearchParams(buildSearchParams(trimmedText));
  }

  function handlePageChange(newPage: number) {
    const nextParams = new URLSearchParams(searchParams);

    if (newPage === 1) {
      nextParams.delete("page");
    } else {
      nextParams.set("page", String(newPage));
    }

    setSearchParams(nextParams);
  }

  const { data, isLoading, error } = useSideQuests({
    text: textParam,
    page: currentPage - 1, // backend takes in 0
  });

  return (
    <>
      <main className="container">
        <section className={styles.header}>
          <h1 className={`heading-secondary ${styles.heading}`}>
            Exploring all side quests
          </h1>

          <SearchBar
            value={inputValue}
            onChange={handleInputChange}
            onSearch={handleSearch}
            placeholder="Search destinations, activities, or keywords..."
          />
        </section>

        {error ? (
          <Error error={error} />
        ) : (
          <QuestList quests={data?.content ?? []} isLoading={isLoading} />
        )}
      </main>

      <footer className="container--footer">
        {!isLoading && !error && data && (
          <Pagination
            currentPage={currentPage}
            totalPages={data.totalPages}
            hasNextPage={data.hasNext}
            onClick={handlePageChange}
          />
        )}
      </footer>
    </>
  );
}
