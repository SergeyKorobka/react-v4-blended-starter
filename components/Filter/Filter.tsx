"use client";

import styles from "./Filter.module.css";

// TODO (крок 8): зроби поле керованим через useQueryState("filter",
// parseAsString.withDefault("")) з nuqs: значення фільтра живе в адресі
// сторінки (/rates?filter=us)

export function Filter() {
  return (
    <input
      className={styles.input}
      type="text"
      placeholder="What currency are you looking for?🧐"
      aria-label="Filter currencies"
    />
  );
}
