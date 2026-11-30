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
