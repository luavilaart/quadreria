import { createServerFn } from "@tanstack/react-start";
import { newsletterSubmissionSchema, saveNewsletterSignup } from "./newsletter";

export const subscribeToNewsletter = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => newsletterSubmissionSchema.parse(input))
  .handler(async ({ data }) => saveNewsletterSignup(data, async (signup) => {
    // This public endpoint only accepts validated newsletter records; no private data is returned.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    return supabaseAdmin.from("visitor_newsletter_signups").insert(signup);
  }));