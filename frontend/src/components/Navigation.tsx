import { NavLink } from "react-router-dom";
import styles from "./Navigation.module.css";

export default function Navigation() {
  return (
    <nav className={styles.navigation}>
      <ul className={styles.list}>
        <li>
          <NavLink className={styles.link} to="/explore">
            Explore
          </NavLink>
        </li>
        <li>
          <NavLink className={styles.link} to="/saved">
            Saved
          </NavLink>
        </li>
        <li>
          <NavLink className={styles.link} to="/about">
            About
          </NavLink>
        </li>
        <li>
          <NavLink className={styles.login} to="/login">
            Login
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
