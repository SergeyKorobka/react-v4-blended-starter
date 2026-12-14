import styles from "./PostList.module.css";

export function PostList() {
  return (
    <ul className={styles.list}>
      {/* Елемент списку для кожного поста */}
      <li className={styles.item}>
        <span className={styles.category}>category</span>
        <h3 className={styles.title}>Post title</h3>
        <p className={styles.body}>Post text</p>
      </li>
    </ul>
  );
}
