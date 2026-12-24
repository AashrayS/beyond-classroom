import { z } from "zod";

export const waitlistSchema = z.object({
  parentName: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().email("Please enter a valid email"),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[\d\s-]{8,16}$/, "Please enter a valid phone / WhatsApp number"),
  city: z.string().trim().min(2, "Please enter your city").max(80, "Please enter just the city"),
  childAge: z.union([z.literal(""), z.string().trim().regex(/^([1-9]|[1-9]\d)$/, "Please enter an age in years")]).optional(),
  source: z.string().optional(),
  consent: z.literal(true, { error: "Please tick this so we can contact you" }),
  // Spam trap: people never see it. The name must not look like a real field, or browser autofill
  // fills it in and a genuine sign-up is lost (it was "company" once). The server does the check.
  trap: z.string().optional(),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;
