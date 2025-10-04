"use client";

import * as React from "react";
import { useCart } from "@/lib/zustand/cart-store";
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CartSheet({ children }: { children: React.ReactNode }) {
  const items = useCart(s => s.items);
  const subtotal = useCart(s => s.subtotal());
  const setQty = useCart(s => s.setQty);
  const remove = useCart(s => s.remove);

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="w-[420px] sm:max-w-none">
        <SheetHeader>
          <SheetTitle>Warenkorb</SheetTitle>
        </SheetHeader>

        <div className="mt-4 space-y-4">
          {items.length === 0 ? (
            <p className="text-sm text-muted-foreground">Ihr Warenkorb ist leer.</p>
          ) : (
            items.map(it => (
              <div key={it.id} className="flex gap-3 border rounded-lg p-3">
                {it.image ? (
                  <Image src={it.image} alt={it.name} width={64} height={64} className="rounded-md object-cover" />
                ) : <div className="w-16 h-16 bg-muted rounded-md" />}
                <div className="flex-1">
                  <div className="font-medium">{it.name}</div>
                  <div className="text-sm text-muted-foreground">{(it.price).toFixed(2)} €</div>
                  <div className="mt-2 flex items-center gap-2">
                    <button aria-label="Menge verringern" onClick={() => setQty(it.id, it.qty - 1)}><Minus className="h-4 w-4" /></button>
                    <span className="w-6 text-center">{it.qty}</span>
                    <button aria-label="Menge erhöhen" onClick={() => setQty(it.id, it.qty + 1)}><Plus className="h-4 w-4" /></button>
                    <button className="ml-auto text-destructive" onClick={() => remove(it.id)}><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="mt-6 border-t pt-4 flex justify-between">
          <span className="font-medium">Zwischensumme</span>
          <span className="font-semibold">{subtotal.toFixed(2)} €</span>
        </div>

        <SheetFooter className="mt-4">
          <Link href="/checkout" className="w-full">
            <Button className="w-full" disabled={items.length === 0}>Zur Kasse</Button>
          </Link>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}