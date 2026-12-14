"use client";

import { useId } from "react";
import { Search } from "lucide-react";
import styles from "./SearchBox.module.css";

// TODO: зроби поле керованим через useQueryState з nuqs:
// параметр search, parseAsString.withDefault("") і shallow: false;
// адреса оновлюється з limitUrlUpdates: debounce(300).
// Новий пошук прибирає page з адреси: setPage(null) з тим самим debounce (див. ТЗ)

export function SearchBox() {
  const id = useId();

  return (
    <div className={`field ${styles.box}`}>
      <label className="label" htmlFor={id}>
        Search
      </label>
      <div className={styles.inputWrapper}>
        <Search className={styles.icon} size={18} aria-hidden />
        <input
          className={`input ${styles.input}`}
          id={id}
          type="search"
          placeholder="Search by title"
        />
      </div>
    </div>
  );
}
