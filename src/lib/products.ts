import fs from "node:fs";
import path from "node:path";

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  image?: string;
  vat?: number;
};

export async function loadProducts(): Promise<Product[]> {
  const p = path.join(process.cwd(), "src/content/products/example.json");
  const raw = await fs.promises.readFile(p, "utf-8");
  return JSON.parse(raw) as Product[];
}

export async function getProductBySlug(slug: string) {
  const all = await loadProducts();
  return all.find(p => p.slug === slug) ?? null;
}