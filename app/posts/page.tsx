import Link from "next/link";
import { Plus } from "lucide-react";
import { MessagePanel } from "@/components/MessagePanel/MessagePanel";
import styles from "./page.module.css";

// TODO: сторінка лишається синхронною і передає searchParams
// у неекспортований async-компонент PostsContent у цьому ж файлі.
// PostsContent стоїть усередині <Suspense> з fallback:
// <MessagePanel text="Loading…" role="status" /> (див. ТЗ)

// TODO: PostsContent читає search, category і page через getSearchParam,
// робить запити getPosts і getCategories в одному Promise.all і рендерить
// SearchBox, CategoryFilter і PostList або порожній стан, а під списком —
// Pagination, коли сторінок більше ніж одна (див. ТЗ)

export default function PostsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.headingRow}>
        <h1>Posts</h1>
        <Link className="button buttonPrimary" href="/posts/new">
          <Plus size={18} aria-hidden />
          New post
        </Link>
      </div>

      <MessagePanel text="Posts will be here" />

      {/* Розмітка фільтрів:
      <div className={styles.filters}>
        <SearchBox />
        <CategoryFilter categories={categories} />
      </div> */}
    </div>
  );
}
