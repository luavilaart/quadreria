import { useId, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useLang, useT } from "@/i18n";
import { legalInlineCopy, legalPaths } from "@/i18n/legal";
import { newsletterEmailSchema } from "@/lib/newsletter";
import { subscribeToNewsletter } from "@/lib/newsletter.functions";
import { QButton } from "./QButton";

export function FooterNewsletter() {
  const id = useId();
  const t = useT().newsletter;
  const language = useLang();
  const subscribe = useServerFn(subscribeToNewsletter);
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<"invalidEmail" | "unavailable" | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    if (!website && !newsletterEmailSchema.safeParse(email).success) {
      setError("invalidEmail");
      return;
    }
    setError(null);
    setSending(true);
    try {
      const result = await subscribe({ data: { email, language, website } });
      if (result.ok) { setSuccess(true); setEmail(""); }
      else setError(result.error);
    } catch {
      setError("unavailable");
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 max-w-md space-y-2" aria-busy={sending}>
      <label htmlFor={`${id}-email`} className="label block text-stone">{t.label}</label>
      <div className="flex flex-wrap gap-2">
        <input id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={254}
          value={email} onChange={(event) => { setEmail(event.target.value); setError(null); setSuccess(false); }}
          aria-invalid={Boolean(error)} aria-describedby={`${id}-consent${error ? ` ${id}-error` : ""}`}
          placeholder={t.placeholder} disabled={sending}
          className="min-h-11 min-w-0 flex-1 rounded-full border border-line bg-card px-4 py-2 text-sm" />
        <QButton type="submit" disabled={sending} className="btn-ghost !px-4 !py-2 text-sm">{sending ? t.sending : t.subscribe}</QButton>
      </div>
      <div hidden aria-hidden="true">
        <label htmlFor={`${id}-website`}>{t.website}</label>
        <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" maxLength={4096}
          value={website} onChange={(event) => setWebsite(event.target.value)} />
      </div>
      {error && <p id={`${id}-error`} role="alert" className="text-sm text-deep-tomato">{t[error]}</p>}
      <p id={`${id}-consent`} className="text-xs text-stone">
        {t.consent}{" "}
        <Link to={legalPaths[language].privacy} className="underline hover:text-deep-tomato">
          {legalInlineCopy[language].newsletterSuffix}
        </Link>
      </p>
      <p role="status" aria-live="polite" aria-atomic="true" className="text-sm text-stone">{success ? t.success : ""}</p>
    </form>
  );
}