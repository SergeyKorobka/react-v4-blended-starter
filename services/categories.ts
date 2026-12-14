import type { Category } from "@/types/post";

// TODO: закешуй результат функції: першим рядком "use cache",
// другим — cacheLife("hours") з next/cache (див. ТЗ)
export async function getCategories() {
  const res = await fetch(`${process.env.API_URL}/categories`);

  if (!res.ok) {
    throw new Error("Failed to load categories");
  }

  const categories: Category[] = await res.json();
  return categories;
}
