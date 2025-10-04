"use client";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/zustand/cart-store";
import type { Product } from "@/lib/products";

export default function AddToCartButton({ product }: { product: Product }) {
  const add = useCart(s => s.add);
  return (
    <Button onClick={() => add(product, 1)}>In den Warenkorb</Button>
  );
}