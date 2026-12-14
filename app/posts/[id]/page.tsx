import { MessagePanel } from "@/components/MessagePanel/MessagePanel";

// TODO: сторінка приймає params з типом PageProps<"/posts/[id]">
// і рендерить <Suspense> з fallback <MessagePanel text="Loading…" role="status" />.
// Усередині — неекспортований async-компонент PostContent: він чекає params,
// отримує пост через getPostById і рендерить PostDetails,
// а якщо поста немає — викликає notFound() (див. ТЗ)

export default function PostPage() {
  return <MessagePanel text="Post details will be here" />;
}
