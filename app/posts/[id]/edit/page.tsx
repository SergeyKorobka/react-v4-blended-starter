import { MessagePanel } from "@/components/MessagePanel/MessagePanel";

// Додаткове завдання.
// TODO: сторінка редагування: як і сторінка поста, чекає params усередині
// <Suspense>, отримує пост і категорії в одному Promise.all, для неіснуючого id
// викликає notFound() і рендерить PostForm з title="Edit post" і пропсом post
// (див. ТЗ)

export default function EditPostPage() {
  return <MessagePanel text="Edit form will be here" />;
}
