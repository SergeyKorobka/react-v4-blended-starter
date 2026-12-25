import { Search } from "lucide-react";
import styles from "./Form.module.css";
import { toast } from "sonner";

type FormProps = {
  onSubmit: (query: string) => void;
};

export function Form({ onSubmit }: FormProps) {
  const handleSubmit = (formData: FormData) => {
    const query = String(formData.get("search") ?? "").trim();

    if (!query) {
      toast.error("Please enter your search query.");
      return;
    }

    onSubmit(query);
  };

  return (
    <form className={styles.form} action={handleSubmit}>
      <input
        className={styles.input}
        placeholder="What do you want to write?"
        name="search"
        autoFocus
      />

      <button className={styles.button} type="submit" aria-label="Search">
        <Search size={16} />
      </button>
    </form>
  );
}
