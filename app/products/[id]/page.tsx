import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartButton from "../../components/AddToCartButton";
import { getProductById, type Product } from "@/lib/products";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000";

async function getProduct(id: string): Promise<Product | null> {
  const response = await fetch(`${API_URL}/api/products/${id}`, {
    cache: "no-store",
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Не удалось загрузить товар: ${response.status}`);
  }

  return response.json();
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(Number(id));

  return {
    title: product ? product.name : "Товар не найден",
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="container page">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link href="/">Главная</Link>
        <span aria-hidden="true">/</span>
        <Link href="/products">Товары</Link>
        <span aria-hidden="true">/</span>
        <span>{product.name}</span>
      </nav>

      <section className="panel product-detail">
        <div className="product-detail__info">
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

          <h1>{product.name}</h1>
          <p className="lead">{product.description}</p>

          <p className="product-detail__price">
            {product.price} <span>BYN</span>
          </p>

          <div className="product-detail__actions">
            <AddToCartButton disabled={!product.available} />
            <Link className="button button--secondary" href="/products">
              Назад в каталог
            </Link>
          </div>
        </div>

        <dl className="specs">
          <div>
            <dt>Артикул</dt>
            <dd>WT-{String(product.id).padStart(3, "0")}</dd>
          </div>
          <div>
            <dt>Категория</dt>
            <dd>{product.category}</dd>
          </div>
          <div>
            <dt>Цена</dt>
            <dd>{product.price} BYN</dd>
          </div>
          <div>
            <dt>Доступность</dt>
            <dd>{product.available ? "Есть на складе" : "Ожидается"}</dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
