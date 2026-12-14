"use client";

import { useId } from "react";
import Link from "next/link";
import type { Category } from "@/types/post";
import styles from "./PostForm.module.css";

type PostFormProps = {
  title: string;
  categories: Category[];
};

// TODO: підключи форму до React Hook Form: useForm з zodResolver(postFormSchema)
// зі schemas/posts.ts і mode: "onTouched". Під час сабміту виклич
// createPostAction і покажи помилку дії через setError("root") (див. ТЗ)

export function PostForm({ title, categories }: PostFormProps) {
  const titleId = useId();
  const bodyId = useId();
  const categoryId = useId();

  return (
    <form className={styles.form}>
      <h1>{title}</h1>

      <div className="field">
        <label className="label" htmlFor={titleId}>
          Title
        </label>
        <input className="input" id={titleId} name="title" />
        {/* Помилка поля: <p className="fieldError">...</p> */}
      </div>

      <div className="field">
        <label className="label" htmlFor={bodyId}>
          Content
        </label>
        <textarea
          className={`input ${styles.textarea}`}
          id={bodyId}
          name="body"
        />
      </div>

      <div className="field">
        <label className="label" htmlFor={categoryId}>
          Category
        </label>
        <select className="input" id={categoryId} name="category">
          <option value="">Select a category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      {/* Помилка дії: <p className="formError" role="alert">...</p> */}

      <div className={styles.actions}>
        <button className="button buttonPrimary" type="submit">
          Save post
        </button>
        <Link className="button buttonGhost" href="/posts">
          Cancel
        </Link>
      </div>
    </form>
  );
}
