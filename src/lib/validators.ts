import { z } from "zod";

export const ContactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
  hp: z.string().optional(),        // Honeypot
  ts: z.string().optional(),        // Timestamp
});
export type ContactInput = z.infer<typeof ContactSchema>;

