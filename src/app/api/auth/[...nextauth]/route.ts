import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Email from "next-auth/providers/email";
import { z } from "zod";

const withEmail = process.env.EMAIL_SERVER && process.env.EMAIL_FROM;

const auth = NextAuth({
  session: { strategy: "jwt" },
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    ...(withEmail ? [Email({
      server: process.env.EMAIL_SERVER, // SMTP URL
      from: process.env.EMAIL_FROM,
    })] : [])
  ],
  callbacks: {
    async jwt({ token, account, profile }) {
      if (account?.provider === "google" && profile) {
        token.name = (profile as any).name ?? token.name;
        token.picture = (profile as any).picture ?? token.picture;
      }
      return token;
    },
    async session({ session, token }) {
      session.user = {
        ...session.user,
        name: token.name as string | null,
        image: token.picture as string | null,
        email: session.user?.email ?? null
      } as any;
      return session;
    },
  }
});

const handler = auth;
export { handler as GET, handler as POST };