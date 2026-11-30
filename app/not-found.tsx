import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container page">
      <div className="empty-state panel">
        <p className="eyebrow">404</p>
        <h1>Страница не найдена</h1>
        <p>
          Возможно, товар был удалён или адрес введён с ошибкой. Вернитесь в
          каталог и выберите другой товар.
        </p>
        <Link className="button" href="/products">
          Вернуться к товарам
        </Link>
      </div>
    </main>
  );
}
