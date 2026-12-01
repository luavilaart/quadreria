import { z } from "zod";

export const newsletterEmailSchema = z.string().trim().toLowerCase().max(254).email();
export const newsletterSubmissionSchema = z.object({
  email: z.string().max(4096),
  language: z.enum(["en", "es"]),
  website: z.string().max(4096).default(""),
});

type Submission = z.infer<typeof newsletterSubmissionSchema>;
type Signup = { email: string; language: "en" | "es"; source: "footer" };
export type NewsletterResult = { ok: true } | { ok: false; error: "invalidEmail" | "unavailable" };

/** Same response for a new subscription, duplicate email, or honeypot submission. */
export async function saveNewsletterSignup(
  input: Submission,
  insert: (signup: Signup) => Promise<{ error: { code?: string } | null }>,
): Promise<NewsletterResult> {
  if (input.website) return { ok: true };
  const email = newsletterEmailSchema.safeParse(input.email);
  if (!email.success) return { ok: false, error: "invalidEmail" };
  try {
    const { error } = await insert({ email: email.data, language: input.language, source: "footer" });
    if (error && error.code !== "23505") return { ok: false, error: "unavailable" };
    return { ok: true };
  } catch {
    return { ok: false, error: "unavailable" };
  }
}