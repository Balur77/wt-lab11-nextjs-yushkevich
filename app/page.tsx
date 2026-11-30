import Link from "next/link";

export default function Home() {
  return (
    <main className="container page">
      <section className="hero">
        <p className="eyebrow">Лабораторная работа WT-11</p>
        <h1>Web-технологии</h1>
        <p className="lead">
          Обзорная работа по Next.js. Разработка современных веб-приложений с
          использованием React и Next.js.
        </p>
        <div className="hero__actions">
          <Link className="button" href="/products">
            Перейти к товарам
          </Link>
          <Link className="button button--secondary" href="/about">
            О приложении
          </Link>
        </div>
      </section>

      <section className="section">
        <h2>Разделы приложения</h2>
        <nav className="card-grid" aria-label="Разделы приложения">
          <Link className="card-link" href="/about">
            <span className="card-link__title">О приложении</span>
            <span className="card-link__text">
              Информация о дисциплине и учебном проекте.
            </span>
          </Link>
          <Link className="card-link" href="/products">
            <span className="card-link__title">Товары</span>
            <span className="card-link__text">
              Каталог интернет-магазина, данные из API.
            </span>
          </Link>
          <Link className="card-link" href="/contacts">
            <span className="card-link__title">Контакты</span>
            <span className="card-link__text">
              Адрес, телефон и электронная почта магазина.
            </span>
          </Link>
        </nav>
      </section>
    </main>
  );
}
