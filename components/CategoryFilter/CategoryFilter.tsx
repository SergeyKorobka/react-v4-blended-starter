"use client";

import { useId } from "react";
import type { Category } from "@/types/post";
import styles from "./CategoryFilter.module.css";

type CategoryFilterProps = {
  categories: Category[];
};

// TODO: значення селекта бери з параметра адреси category через useQueryState
// з nuqs (parseAsString.withDefault(""), shallow: false) і записуй його
// під час зміни селекта, без debounce. Новий фільтр прибирає page
// з адреси через setPage(null) (див. ТЗ)

export function CategoryFilter({ categories }: CategoryFilterProps) {
  const id = useId();

  return (
    <div className={`field ${styles.filter}`}>
      <label className="label" htmlFor={id}>
        Category
      </label>
      <select className="input" id={id}>
        <option value="">All categories</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>
    </div>
  );
}
