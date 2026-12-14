import { useId } from "react";
import styles from "./PostForm.module.css";

// TODO: опиши над компонентом схему Zod postSchema і тип PostFormValues через z.infer

export function PostForm() {
  const fieldId = useId();

  return (
    <form className={styles.form} noValidate>
      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${fieldId}-title`}>
          Title
        </label>
        <input className={styles.input} type="text" id={`${fieldId}-title`} />
        {/* Помилка поля: <p className={styles.error}>...</p> */}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${fieldId}-body`}>
          Content
        </label>
        <textarea className={styles.textarea} id={`${fieldId}-body`} />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${fieldId}-category`}>
          Category
        </label>
        <select className={styles.input} id={`${fieldId}-category`}>
          <option value="">Select a category</option>
          <option value="news">News</option>
          <option value="tutorial">Tutorial</option>
          <option value="opinion">Opinion</option>
        </select>
      </div>

      {/* Помилка сервера: <p className={styles.formError}>...</p> */}

      <button className={styles.button} type="submit">
        Create post
      </button>
    </form>
  );
}
