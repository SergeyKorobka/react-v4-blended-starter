import { Container } from "@/components/Container/Container";
import { PostForm } from "@/components/PostForm/PostForm";
import { Section } from "@/components/Section/Section";
import styles from "./App.module.css";

export function App() {
  return (
    <Section>
      <Container>
        <div className={styles.header}>
          <h1 className={styles.title}>Posts</h1>
          <button className={styles.button} type="button">
            New post
          </button>
        </div>

        <PostForm />

        {/* Loader, Text, PostList, Toaster */}
      </Container>
    </Section>
  );
}
