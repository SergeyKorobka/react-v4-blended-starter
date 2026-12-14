"use client";

import { Trash2 } from "lucide-react";

// Додаткове завдання.
// TODO: під час кліку виклич Server Action deletePostAction(postId).
// Поки дія виконується, кнопка заблокована й показує Deleting… (див. ТЗ)

export function DeleteButton() {
  return (
    <button className="button buttonDanger" type="button">
      <Trash2 size={18} aria-hidden />
      Delete
    </button>
  );
}
