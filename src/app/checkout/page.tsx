"use client";

import { useSession, signIn } from "next-auth/react";
import { useCart } from "@/lib/zustand/cart-store";
import { Button } from "@/components/ui/button";
import { useMemo } from "react";

export default function CheckoutPage() {
  const { data } = useSession();
  const items = useCart(s => s.items);
  const subtotal = useCart(s => s.subtotal());

  const canCheckout = useMemo(() => items.length > 0, [items.length]);

  return (
    <div className="container py-12 max-w-2xl">
      <h1 className="text-2xl font-semibold mb-6">Kasse</h1>

      {!data?.user && (
        <div className="mb-6 rounded-md border p-4">
          <p className="mb-3 text-sm">
            Optional: Melden Sie sich an, um Bestellungen zu speichern & schneller fortzufahren.
          </p>
          <Button onClick={() => signIn("google")}>Mit Google anmelden</Button>
        </div>
      )}

      {items.length === 0 ? (
        <p>Ihr Warenkorb ist leer.</p>
      ) : (
        <>
          <div className="space-y-3">
            {items.map(it => (
              <div key={it.id} className="flex justify-between">
                <div>{it.name} × {it.qty}</div>
                <div>{(it.price * it.qty).toFixed(2)} €</div>
              </div>
            ))}
          </div>
          <div className="mt-4 border-t pt-4 flex justify-between font-medium">
            <span>Zwischensumme</span>
            <span>{subtotal.toFixed(2)} €</span>
          </div>

          {/* Platzhalter: hier später Payment / Anfrage / Rezept-Upload etc. */}
          <div className="mt-6">
            <Button disabled={!canCheckout} onClick={() => alert("Demo: Bestellanfrage gesendet")}>
              Bestellanfrage senden
            </Button>
          </div>
        </>
      )}
    </div>
  );
}