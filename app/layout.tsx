import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Web-технологии — лабораторная WT-11",
    template: "%s — Web-технологии",
  },
  description:
    "Учебное приложение на Next.js: маршрутизация, серверные компоненты, API-маршруты и загрузка данных.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru">
      <body>
        <header className="site-header">
          <div className="container site-header__inner">
            <Link className="brand" href="/">
              <span className="brand__mark">WT</span>
              <span>Web-технологии</span>
            </Link>

            <nav className="site-nav" aria-label="Основная навигация">
              <Link href="/">Главная</Link>
              <Link href="/about">О приложении</Link>
              <Link href="/products">Товары</Link>
              <Link href="/contacts">Контакты</Link>
            </nav>
          </div>
        </header>

        {children}

        <footer className="site-footer">
          <div className="container">
            Лабораторная работа WT-11 · Next.js · Юшкевич В.
          </div>
        </footer>
      </body>
    </html>
  );
}
