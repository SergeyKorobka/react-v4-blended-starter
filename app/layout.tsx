import type { Metadata } from "next";
import "modern-normalize/modern-normalize.css";
import "./globals.css";
import { Header } from "@/components/Header/Header";

// TODO (крок 1): задай шаблон заголовка: default "Currency Exchange",
// template "%s · Currency Exchange"
export const metadata: Metadata = {
  title: "Currency Exchange",
  description: "Convert currencies and check current exchange rates",
};

// TODO (кроки 3–4): обгорни вміст body у NuqsAdapter і CurrencyProvider
// та додай GeolocationChecker перед Header (див. ТЗ)

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
