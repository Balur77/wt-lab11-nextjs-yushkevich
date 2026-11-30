export type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  available: boolean;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Ноутбук",
    price: 2500,
    category: "Компьютеры",
    description:
      "Ноутбук с 15-дюймовым экраном, 16 ГБ оперативной памяти и SSD на 512 ГБ. Подходит для учёбы и работы.",
    available: true,
  },
  {
    id: 2,
    name: "Мышь",
    price: 80,
    category: "Аксессуары",
    description:
      "Беспроводная оптическая мышь с тихими кнопками и регулируемой чувствительностью сенсора.",
    available: true,
  },
  {
    id: 3,
    name: "Клавиатура",
    price: 150,
    category: "Аксессуары",
    description:
      "Механическая клавиатура с подсветкой и компактным корпусом. Раскладка — русская и английская.",
    available: false,
  },
];

export function getProductById(id: number): Product | undefined {
  return products.find((product) => product.id === id);
}
