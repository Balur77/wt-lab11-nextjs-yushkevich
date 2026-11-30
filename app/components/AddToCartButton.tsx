"use client";

import { useState } from "react";

type AddToCartButtonProps = {
  disabled?: boolean;
};

export default function AddToCartButton({
  disabled = false,
}: AddToCartButtonProps) {
  const [count, setCount] = useState(0);

  return (
    <button
      type="button"
      className="button"
      disabled={disabled}
      onClick={() => setCount((current) => current + 1)}
    >
      {disabled
        ? "Нет в наличии"
        : count > 0
          ? `В корзине: ${count}`
          : "В корзину"}
    </button>
  );
}
