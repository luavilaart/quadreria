import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import type { PublicCertificate } from "./certificates";

export const verifyCertificateFn = createServerFn({ method: "GET" })
  .inputValidator((input: { code: string }) => input)
  .handler(async ({ data }): Promise<PublicCertificate | null> => {
    const code = data.code.trim();
    if (!code) return null;
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
    const supabasePublic = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
      auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) => {
          const h = new Headers(init?.headers);
          if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
          h.set("apikey", key);
          return fetch(input, { ...init, headers: h });
        },
      },
    });
    const { data: rows, error } = await supabasePublic.rpc("verify_certificate", { p_code: code });
    if (error || !rows || rows.length === 0) return null;
    const row = rows[0];
    if (!row) return null;
    return {
      certificate_code: row.certificate_code,
      status: row.status as PublicCertificate["status"],
      issued_at: row.issued_at,
      revoked_at: row.revoked_at,
      replaced_by_code: row.replaced_by_code,
      artist_name: row.artist_name,
      artist_handle: row.artist_handle,
      room_color: row.room_color,
      piece_id: row.piece_id,
      piece_title: row.piece_title,
      piece_year: row.piece_year,
      medium: row.medium,
      specialty: row.specialty,
      materials: row.materials,
      dimensions: row.dimensions,
      format: row.format,
      edition_number: row.edition_number,
      edition_size: row.edition_size,
      piece_image: row.piece_image,
      place: row.place,
      sample: row.sample,
    };
  });