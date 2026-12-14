import { PostForm } from "@/components/PostForm/PostForm";

// TODO: зроби сторінку асинхронною, отримай категорії через getCategories
// і передай їх у PostForm (див. ТЗ)

export default function NewPostPage() {
  return <PostForm title="New post" categories={[]} />;
}
