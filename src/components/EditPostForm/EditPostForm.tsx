import { useId } from "react";
import styles from "./EditPostForm.module.css";

// Додаткове завдання.
// TODO: опиши над компонентом схему Zod editPostSchema і тип EditPostFormValues
// через z.infer, підключи форму до React Hook Form (див. ТЗ)

export function EditPostForm() {
  const fieldId = useId();

  return (
    <form className={styles.form} noValidate>
      <h2 className={styles.heading}>Edit post</h2>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${fieldId}-title`}>
          Title
        </label>
        <input className={styles.input} type="text" id={`${fieldId}-title`} />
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

      <div className={styles.buttons}>
        <button className={styles.button} type="submit">
          Save
        </button>
        <button className={styles.cancelButton} type="button">
          Cancel
        </button>
      </div>
    </form>
  );
}
