import styles from "./Loader.module.css";

export default function Loader() {
  return (
    <div className={styles.container} role="status" aria-label="Loading">
      <span className={`material-symbols-outlined ${styles.icon}`} aria-hidden="true">
        progress_activity
      </span>
    </div>
  );
}
