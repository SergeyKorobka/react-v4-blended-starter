import { Container } from "@/components/Container/Container";
import { Section } from "@/components/Section/Section";
import { Heading } from "@/components/Heading/Heading";

// TODO (крок 1): додай metadata з title "Rates"

// TODO (крок 6): сторінка рендерить <Suspense> з fallback <Loader />,
// а в ньому неекспортований async-компонент RatesContent: він отримує курси
// через getLatestRates() і передає їх у клієнтський компонент RatesView,
// який рахує курси відносно базової валюти (див. ТЗ)

export default function RatesPage() {
  return (
    <Section>
      <Container>
        <Heading
          info
          bottom
          title="$ $ $ Current exchange rate for 1 UAH $ $ $"
        />
      </Container>
    </Section>
  );
}
