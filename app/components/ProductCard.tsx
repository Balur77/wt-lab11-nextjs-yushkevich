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
