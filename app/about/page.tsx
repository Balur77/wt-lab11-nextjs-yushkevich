import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "О приложении",
  description: "Информация об учебном приложении по дисциплине «Web-технологии».",
};

export default function About() {
  return (
    <main className="container page">
      <div className="page-header">
        <p className="eyebrow">WT-11</p>
        <h1>О приложении</h1>
      </div>

      <div className="panel prose">
        <p>
          Это учебное приложение по дисциплине «Web-технологии». Приложение
          разработано с использованием Next.js и предназначено для знакомства
          с маршрутизацией, серверными компонентами и API-маршрутами.
        </p>

        <h2>Что реализовано</h2>
        <ul>
          <li>главная страница и несколько статических маршрутов;</li>
          <li>каталог товаров с переиспользуемым компонентом карточки;</li>
          <li>серверная загрузка данных из собственного API;</li>
          <li>динамический маршрут отдельного товара;</li>
          <li>навигация между страницами с помощью компонента Link.</li>
        </ul>

        <h2>Технологии</h2>
        <p>
          Next.js 16 (App Router), React 19, TypeScript. Стили оформлены
          средствами обычного CSS без дополнительных библиотек.
        </p>
      </div>
    </main>
  );
}
