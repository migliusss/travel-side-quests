import styles from "./Pagination.module.css";

interface PaginationProps {
  currentPage: number;
  totalPages?: number;
  hasNextPage?: boolean;
  onClick: (value: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  hasNextPage,
  onClick,
}: PaginationProps) {
  return (
    <section className={styles.pagination}>
      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={() => onClick(currentPage - 1)}
      >
        Previous
      </button>

      <span>
        Page {currentPage} of {totalPages}
      </span>

      <button
        type="button"
        disabled={!hasNextPage}
        onClick={() => onClick(currentPage + 1)}
      >
        Next
      </button>
    </section>
  );
}
