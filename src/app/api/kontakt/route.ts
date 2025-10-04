import { NextResponse } from "next/server";
import { ContactSchema } from "@/lib/validators";

export async function POST(req: Request) {
  const form = await req.formData();
  const data = Object.fromEntries(form) as Record<string, string>;
  const parsed = ContactSchema.safeParse(data);

  // Spam-Heuristik: Honeypot oder <2s Ausfüllzeit
  const tooFast = data.ts && Date.now() - Number(data.ts) < 2000;
  if (!parsed.success || (data.hp && data.hp.length > 0) || tooFast) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // TODO: E-Mail versenden (SMTP/Brevo) – lib/mail.ts
  // await sendContactMail(parsed.data)

  return NextResponse.json({ ok: true }, { status: 200 });
}

