import type { Post } from "@/types/post";

const apiUrl = import.meta.env.VITE_API_URL;

export async function fetchPosts(): Promise<Post[]> {
  const res = await fetch(`${apiUrl}/posts`);

  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  const data: Post[] = await res.json();
  return data;
}

// TODO: напиши функцію createPost(post), яка приймає Omit<Post, "id">,
// робить POST-запит на /posts і повертає створений пост (див. ТЗ)

// Додаткове завдання.
// TODO: напиши функцію updatePost(id, post), яка робить PATCH-запит на /posts/:id
// і повертає оновлений пост, і функцію deletePost(id), яка робить DELETE-запит
// на /posts/:id (див. ТЗ)
