"use client";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <div className="container py-12 max-w-md">
      <h1 className="text-2xl font-semibold mb-6">Anmelden</h1>
      <div className="space-y-3">
        <Button className="w-full" onClick={() => signIn("google")}>Mit Google anmelden</Button>
      </div>
    </div>
  );
}