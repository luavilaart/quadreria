/**
 * quadreria's own social accounts, shown as icons in the site footer.
 * An account with no URL is not shown. Paste the full https:// link to turn one on.
 */
export type SiteSocial = {
  id: "instagram" | "tiktok" | "linkedin" | "facebook" | "whatsapp";
  label: string;
  url: string | null;
};

export const siteSocials: SiteSocial[] = [
  { id: "instagram", label: "Instagram", url: "https://www.instagram.com/quadreria.art/" },
  { id: "tiktok", label: "TikTok", url: "https://www.tiktok.com/@quadreria.art" },
  { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/company/quadreria-art/" },
  { id: "facebook", label: "Facebook", url: null },
  { id: "whatsapp", label: "WhatsApp", url: null },
];

export const liveSocials = (list: SiteSocial[] = siteSocials) =>
  list.filter(
    (s): s is SiteSocial & { url: string } =>
      typeof s.url === "string" && /^https:\/\//.test(s.url),
  );
