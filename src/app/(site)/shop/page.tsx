import { loadProducts } from "@/lib/products";
import AddToCartButton from "@/components/cart/AddToCartButton";
import Image from "next/image";
import Link from "next/link";

export default async function ShopPage() {
  const products = await loadProducts();
  return (
    <div className="container py-8">
      <h1 className="text-2xl font-semibold mb-6">Shop</h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {products.map(p => (
          <div key={p.id} className="border rounded-xl p-4">
            {p.image && <Image src={p.image} alt={p.name} width={600} height={400} className="rounded-lg object-cover w-full h-48" />}
            <Link href={`/shop/${p.slug}`} className="block mt-3 font-medium hover:underline">{p.name}</Link>
            <div className="text-sm text-muted-foreground">{p.price.toFixed(2)} €</div>
            <div className="mt-3"><AddToCartButton product={p} /></div>
          </div>
        ))}
      </div>
    </div>
  );
}