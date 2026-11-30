import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Контакты",
  description: "Контактная информация интернет-магазина.",
};

export default function Contacts() {
  return (
    <main className="container page">
      <div className="page-header">
        <p className="eyebrow">Обратная связь</p>
        <h1>Контакты</h1>
        <p className="lead">
          Свяжитесь с нами, если у вас есть вопросы по ассортименту или заказу.
        </p>
      </div>

      <div className="contact-grid">
        <section className="panel contact-card">
          <h2>Адрес</h2>
          <p>г. Минск, ул. Интернетная, 11, офис 204</p>
        </section>

        <section className="panel contact-card">
          <h2>Телефон</h2>
          <p>
            <a href="tel:+375291234567">+375 (29) 123-45-67</a>
          </p>
        </section>

        <section className="panel contact-card">
          <h2>Электронная почта</h2>
          <p>
            <a href="mailto:shop@example.by">shop@example.by</a>
          </p>
        </section>

        <section className="panel contact-card">
          <h2>Режим работы</h2>
          <p>Понедельник — пятница, 9:00–18:00</p>
        </section>
      </div>
    </main>
  );
}
