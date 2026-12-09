import { z } from "zod";

export const waitlistSchema = z.object({
  parentName: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().email("Please enter a valid email"),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[\d\s-]{8,16}$/, "Please enter a valid phone / WhatsApp number"),
  childAge: z.union([z.literal(""), z.string().trim().regex(/^([1-9]|[1-9]\d)$/, "Please enter an age in years")]).optional(),
  city: z.string().trim().min(2, "Please enter your city"),
  source: z.string().optional(),
  consent: z.literal(true, { error: "Please tick this so we can contact you" }),
  // Honeypot: real people never see or fill this
  company: z.string().max(0).optional(),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;
