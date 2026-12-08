import { Search } from "lucide-react";
import styles from "./Form.module.css";

export function Form() {
  return (
    <form className={styles.form}>
      <input
        className={styles.input}
        placeholder="What do you want to write?"
        name="search"
        autoFocus
      />

      <button className={styles.button} type="submit" aria-label="Search">
        <Search size={16} />
      </button>
    </form>
  );
}
