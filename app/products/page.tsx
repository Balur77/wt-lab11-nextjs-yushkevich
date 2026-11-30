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
