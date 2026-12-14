"use client";

import { useId } from "react";
import symbols from "./symbols.json";
import styles from "./SelectRates.module.css";

// TODO (крок 7): візьми baseCurrency і setBaseCurrency з useCurrency().
// Поки базової валюти немає, компонент нічого не рендерить. Селект показує
// baseCurrency, а під час зміни записує обрану валюту через setBaseCurrency.

export function SelectRates() {
  const id = useId();

  return (
    <div className={styles.box}>
      <label className={styles.text} htmlFor={id}>
        Your base currency:
      </label>
      <select className={styles.select} id={id}>
        {symbols.map(({ label, value }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
}
