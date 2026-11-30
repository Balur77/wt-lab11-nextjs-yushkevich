# Отчёт по лабораторной работе WT-11

**Дисциплина:** Web-технологии  
**Тема:** Разработка веб-приложений с использованием Next.js  
**Выполнил:** Юшкевич Владислав  
**Дата:** 30.11.2026

## 1. Цель работы

Познакомиться с фреймворком Next.js и его основными возможностями для
разработки современных веб-приложений: изучить структуру проекта, создать
несколько страниц, настроить маршрутизацию, реализовать компоненты интерфейса,
получить данные на стороне сервера и создать простой API-маршрут.

## 2. Используемое окружение

| Компонент  | Версия   |
| ---------- | -------- |
| Node.js    | v26.13.1 |
| npm        | 11.20.0  |
| Next.js    | 16.4.6   |
| React      | 19.3.0   |
| TypeScript | 5.x      |
| ОС         | Windows  |

Проверка версий:

```bash
node -v   # v26.13.1
npm -v    # 11.20.0
```

## 3. Создание проекта

Проект создан командой:

```bash
npx create-next-app@latest wt-lab11-nextjs-yushkevich
```

При создании выбраны параметры:

```text
TypeScript?          Yes
ESLint?              Yes
Tailwind CSS?        No
Код внутри src/?     No
App Router?          Yes
Изменить alias?      No (используется @/*)
```

Запуск приложения:

```bash
cd wt-lab11-nextjs-yushkevich
npm run dev
```

Приложение доступно по адресу <http://localhost:3000>.

## 4. Структура проекта

```text
wt-lab11-nextjs-yushkevich/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── api/
│   │   └── products/
│   │       ├── [id]/
│   │       │   └── route.ts
│   │       └── route.ts
│   ├── components/
│   │   ├── AddToCartButton.tsx
│   │   └── ProductCard.tsx
│   ├── contacts/
│   │   └── page.tsx
│   ├── products/
│   │   ├── [id]/
│   │   │   └── page.tsx
│   │   └── page.tsx
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── docs/
│   ├── OTCHET.md
│   └── screenshots/
├── lib/
│   └── products.ts
├── public/
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── README.md
└── tsconfig.json
```

Назначение основных элементов:

- `app/` — страницы, макеты и серверная логика;
- `page.tsx` — страница маршрута;
- `layout.tsx` — общий макет приложения;
- `globals.css` — глобальные стили;
- `lib/products.ts` — общие данные и тип товара;
- `public/` — статические файлы;
- `package.json` — зависимости и команды проекта;
- `next.config.ts` — конфигурация Next.js.

## 5. Содержимое package.json

```json
{
  "name": "wt-lab11-nextjs-yushkevich",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "next": "16.4.6",
    "react": "19.3.0",
    "react-dom": "19.3.0"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "16.4.6",
    "typescript": "^5"
  }
}
```

## 6. Главная страница

Файл `app/page.tsx`:

```tsx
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
```

Скриншот главной страницы:

![Главная страница](screenshots/01-home.png)

## 7. Страница «О приложении»

Маршрут создан каталогом `app/about/` с файлом `page.tsx`, поэтому страница
доступна по адресу `/about`.

Скриншот:

![Страница «О приложении»](screenshots/02-about.png)

## 8. Компонент карточки товара

Файл `app/components/ProductCard.tsx`:

```tsx
import Link from "next/link";
import type { Product } from "@/lib/products";
import AddToCartButton from "./AddToCartButton";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-card__meta">
        <span className="badge">{product.category}</span>
        <span
          className={
            product.available
              ? "status status--available"
              : "status status--unavailable"
          }
        >
          {product.available ? "В наличии" : "Нет в наличии"}
        </span>
      </div>

      <h2 className="product-card__title">
        <Link href={`/products/${product.id}`}>{product.name}</Link>
      </h2>

      <p className="product-card__description">{product.description}</p>

      <p className="product-card__price">
        {product.price} <span>BYN</span>
      </p>

      <div className="product-card__actions">
        <AddToCartButton disabled={!product.available} />
        <Link
          className="button button--secondary"
          href={`/products/${product.id}`}
        >
          Подробнее
        </Link>
      </div>
    </article>
  );
}
```

Компонент параметризован через `props`: принимает объект товара и отвечает
только за его визуальное представление. Данные и разметка разделены.

## 9. Страница товаров

Файл `app/products/page.tsx`:

```tsx
import type { Metadata } from "next";
import ProductCard from "../components/ProductCard";
import type { Product } from "@/lib/products";

export const metadata: Metadata = {
  title: "Товары",
  description: "Каталог товаров интернет-магазина.",
};

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000";

async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${API_URL}/api/products`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Не удалось загрузить товары: ${response.status}`);
  }

  return response.json();
}

export default async function Products() {
  const products = await getProducts();

  return (
    <main className="container page">
      <div className="page-header page-header--row">
        <div>
          <p className="eyebrow">Каталог</p>
          <h1>Товары</h1>
          <p className="lead">
            Данные получены на сервере из маршрута <code>/api/products</code>.
          </p>
        </div>
        <p className="counter">
          Всего товаров: <strong>{products.length}</strong>
        </p>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
```

Страница является серверным компонентом: `fetch` выполняется на сервере,
параметр `cache: "no-store"` отключает кэширование и гарантирует получение
актуальных данных при каждом запросе.

Скриншот страницы `/products`:

![Страница товаров](screenshots/03-products.png)

## 10. API-маршрут

Файл `app/api/products/route.ts`:

```ts
import { products } from "@/lib/products";

export async function GET() {
  return Response.json(products);
}
```

Файл `app/api/products/[id]/route.ts` — API отдельного товара:

```ts
import { getProductById } from "@/lib/products";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const product = getProductById(Number(id));

  if (!product) {
    return Response.json({ error: "Товар не найден" }, { status: 404 });
  }

  return Response.json(product);
}
```

Запрос `GET /api/products` возвращает JSON:

```json
[
  {
    "id": 1,
    "name": "Ноутбук",
    "price": 2500,
    "category": "Компьютеры",
    "description": "Ноутбук с 15-дюймовым экраном, 16 ГБ оперативной памяти и SSD на 512 ГБ. Подходит для учёбы и работы.",
    "available": true
  },
  {
    "id": 2,
    "name": "Мышь",
    "price": 80,
    "category": "Аксессуары",
    "description": "Беспроводная оптическая мышь с тихими кнопками и регулируемой чувствительностью сенсора.",
    "available": true
  },
  {
    "id": 3,
    "name": "Клавиатура",
    "price": 150,
    "category": "Аксессуары",
    "description": "Механическая клавиатура с подсветкой и компактным корпусом. Раскладка — русская и английская.",
    "available": false
  }
]
```

Скриншот результата запроса:

![Результат запроса /api/products](screenshots/06-api-products.png)

## 11. Проверка приложения

| URL               | Результат                          | Статус |
| ----------------- | ---------------------------------- | ------ |
| `/`               | главная страница                   | OK     |
| `/about`          | страница «О приложении»            | OK     |
| `/products`       | список товаров                     | OK     |
| `/products/1`     | карточка товара «Ноутбук»          | OK     |
| `/contacts`       | контакты                           | OK     |
| `/api/products`   | JSON с товарами                    | OK     |
| `/api/products/2` | JSON с товаром «Мышь»              | OK     |

Дополнительно проверены:

- переходы по ссылкам без полной перезагрузки страницы;
- работа кнопки «В корзину» (счётчик увеличивается);
- обработка несуществующего товара `/products/99` — страница 404;
- отсутствие ошибок в консоли браузера и терминале;
- production-сборка командой `npm run build`.

Результат сборки:

```text
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /about
├ ƒ /api/products
├ ƒ /api/products/[id]
├ ○ /contacts
├ ƒ /products
└ ƒ /products/[id]

○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand
```

## 12. Дополнительные задания

Выполнены все три варианта.

### Вариант 1. Карточка товара

В `ProductCard` добавлены:

- категория товара;
- описание;
- признак доступности («В наличии» / «Нет в наличии»);
- кнопка «В корзину» (клиентский компонент `AddToCartButton` с состоянием);
- ссылка «Подробнее» на страницу товара.

### Вариант 2. Дополнительная страница

Создана страница `app/contacts/page.tsx` с адресом, телефоном, электронной
почтой и режимом работы.

Скриншот:

![Контакты](screenshots/05-contacts.png)

### Вариант 3. Параметр маршрута

Создан динамический маршрут `app/products/[id]/page.tsx`. Страница получает
параметр `id`, загружает товар из API и отображает подробную информацию.
Для несуществующего идентификатора вызывается `notFound()`.

Скриншот `/products/1`:

![Карточка товара](screenshots/04-product-detail.png)

## 13. Публикация в GitHub

Локальный Git-репозиторий создан, проект закоммичен. Для публикации на GitHub
необходимо создать пустой репозиторий `wt-lab11-nextjs-yushkevich` и выполнить:

```bash
git remote add origin https://github.com/USERNAME/wt-lab11-nextjs-yushkevich.git
git branch -M main
git push -u origin main
```

**Ссылка на GitHub-репозиторий:** _добавляется после публикации проекта в
аккаунте студента._

## 14. Ответы на контрольные вопросы

1. **Что такое Next.js?** — фреймворк для разработки веб-приложений на React,
   который добавляет маршрутизацию, серверный рендеринг, серверные компоненты,
   API-маршруты, оптимизацию и сборку.
2. **Какую роль выполняет React в Next.js?** — React отвечает за компонентную
   модель и формирование пользовательского интерфейса.
3. **Чем Next.js отличается от React?** — React — библиотека для UI, а Next.js —
   полноценный фреймворк с маршрутизацией, серверной частью, рендерингом и
   сборкой.
4. **Что такое App Router?** — современная система маршрутизации Next.js на
   основе каталога `app/`, вложенных макетов и серверных компонентов.
5. **Для чего используется каталог `app`?** — для хранения страниц, макетов,
   маршрутов API и серверной логики приложения.
6. **Что определяет файл `page.tsx`?** — интерфейс страницы конкретного
   маршрута и делает этот маршрут доступным.
7. **Для чего используется `layout.tsx`?** — для общего обрамления страниц
   сегмента (шапка, подвал, навигация), которое сохраняется при переходах.
8. **Как создать новый маршрут в Next.js?** — создать каталог внутри `app/` с
   файлом `page.tsx`; для динамического сегмента использовать `[параметр]`.
9. **Какой URL соответствует `app/about/page.tsx`?** — `/about`.
10. **Для чего используется компонент `Link`?** — для клиентской навигации
    между страницами без полной перезагрузки и с предзагрузкой.
11. **Что такое React-компонент?** — переиспользуемый блок интерфейса,
    реализованный функцией, которая возвращает JSX.
12. **Для чего используется `props`?** — для передачи данных от родительского
    компонента дочернему; `props` доступны только для чтения.
13. **Что такое серверный компонент?** — компонент, который выполняется на
    сервере, может обращаться к БД и файловой системе и не отправляет свой код
    в браузер.
14. **Что такое API Route в Next.js?** — серверный обработчик HTTP-запросов,
    размещённый внутри проекта.
15. **Для чего используется файл `route.ts`?** — для определения обработчиков
    HTTP-методов (`GET`, `POST` и др.) конкретного URL.
16. **Как реализовать обработчик GET-запроса?** — экспортировать функцию
    `export async function GET() { ... }` и вернуть `Response`.
17. **В каком формате API может возвращать данные?** — JSON, текст, HTML,
    бинарные данные, поток; чаще всего используется JSON.
18. **Как получить данные с помощью `fetch()`?** — выполнить
    `const response = await fetch(url)`, проверить `response.ok` и вызвать
    `await response.json()`.
19. **Чем серверный `fetch` отличается от клиентского?** — серверный выполняется
    на сервере при рендеринге (нет CORS, доступны внутренние ресурсы и секреты),
    клиентский — в браузере после загрузки страницы.
20. **Какие преимущества даёт объединение frontend и backend в одном
    Next.js-проекте?** — единая кодовая база, общие типы, проще развёртывание,
    серверные компоненты могут напрямую обращаться к данным, лучше SEO и
    производительность.
21. **Для чего используется `npm run dev`?** — для запуска сервера разработки с
    горячей перезагрузкой.
22. **Для чего используется `npm run build`?** — для создания оптимизированной
    production-сборки, проверки типов и предварительной генерации страниц.
23. **Для чего используется Git при разработке Next.js-приложения?** — для
    контроля версий, истории изменений, совместной работы и публикации кода.
24. **Какие файлы и каталоги не следует загружать в Git?** — `node_modules/`,
    `.next/`, `.env*.local`, логи, временные и собранные файлы.
25. **Какие возможности Next.js можно использовать при разработке полноценных
    веб-приложений?** — SSR, SSG, ISR, App Router, серверные компоненты,
    API-маршруты, кэширование, оптимизацию изображений и шрифтов, метаданные,
    middleware/proxy и готовую production-сборку.

## 15. Вывод

В ходе работы создано приложение на Next.js с несколькими страницами,
маршрутизацией App Router, переиспользуемым компонентом карточки товара,
серверной загрузкой данных и собственным API. Дополнительно реализованы
расширенная карточка товара, страница контактов и динамический маршрут
отдельного товара. Приложение успешно собирается командой `npm run build` и
работает через `npm run dev`.
