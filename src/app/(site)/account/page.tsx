"use client";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AccountPage() {
  const { data, status } = useSession();
  if (status === "loading") return <div className="container py-12">Lade…</div>;
  if (!data?.user) return <div className="container py-12">Nicht angemeldet. <Link href="/login" className="underline">Login</Link></div>;

  return (
    <div className="container py-12 space-y-4">
      <h1 className="text-2xl font-semibold">Mein Konto</h1>
      <div>Name: {data.user.name ?? "—"}</div>
      <div>E-Mail: {data.user.email ?? "—"}</div>
      <Button variant="secondary" onClick={() => signOut({ callbackUrl: "/" })}>Abmelden</Button>
    </div>
  );
}