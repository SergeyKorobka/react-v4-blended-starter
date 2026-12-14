"use client";

import { Heading } from "@/components/Heading/Heading";
import styles from "./error.module.css";

// TODO (крок 6): опиши тип пропсів RatesErrorProps (error: unknown,
// retry: () => void) і виклич retry під час кліку на кнопку Try again

export default function RatesError() {
  return (
    <div className={styles.wrapper}>
      <Heading
        error
        title="Something went wrong...😐 We cannot show current rates!"
      />
      <button className={styles.button} type="button">
        Try again
      </button>
    </div>
  );
}
