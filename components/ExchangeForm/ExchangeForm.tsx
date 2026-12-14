"use client";

import { ArrowLeftRight } from "lucide-react";
import { Heading } from "@/components/Heading/Heading";
import styles from "./ExchangeForm.module.css";

// TODO (крок 5): підключи форму до React Hook Form: useForm з
// zodResolver(exchangeFormSchema), mode: "onTouched" і defaultValues
// { query: "" }. Під час сабміту виклич exchangeAction і збережи результат
// у стані exchangeInfo, а помилку дії покажи через setError("root").
// Поки йде запит, кнопка заблокована й показується <Loader /> (див. ТЗ)

export function ExchangeForm() {
  return (
    <div className={styles.wrapper}>
      <form className={styles.form}>
        <input
          className={styles.input}
          placeholder="15 USD in UAH"
          aria-label="Request in the format 15 USD in UAH"
          autoComplete="off"
          name="query"
        />
        <button className={styles.button} type="submit" aria-label="Convert">
          <ArrowLeftRight size={24} aria-hidden />
        </button>
        {/* Помилка поля: <p className={styles.fieldError}>...</p> */}
      </form>

      <Heading info title="What currencies do you want to exchange?🙂" />

      {/* Результат: <ExchangeInfo {...exchangeInfo} />
          Помилка дії: <Heading error title={...} /> */}
    </div>
  );
}
