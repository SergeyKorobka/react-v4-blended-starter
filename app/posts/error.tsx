"use client";

import { MessagePanel } from "@/components/MessagePanel/MessagePanel";

// TODO: опиши тип пропсів PostsErrorProps (error: unknown, retry: () => void)
// і виклич retry під час кліку на кнопку Try again (див. ТЗ)

export default function PostsError() {
  return (
    <MessagePanel
      title="Something went wrong"
      text="We could not load the posts. Is json-server running?"
      role="alert"
    >
      <button className="button buttonSecondary" type="button">
        Try again
      </button>
    </MessagePanel>
  );
}
