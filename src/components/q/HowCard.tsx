import type { ReactNode } from "react";

/** Numbered "how it works" steps for one audience, with its call to action below. */
export function HowCard({
  title,
  steps,
  children,
}: {
  title: string;
  steps: string[];
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col rounded-2xl border border-line bg-card p-6">
      <h3 className="text-xl">{title}</h3>
      <ol className="mt-4 flex-1 space-y-3">
        {steps.map((s, i) => (
          <li key={s} className="flex gap-3">
            <span className="font-display text-deep-tomato">{i + 1}</span>
            <span>{s}</span>
          </li>
        ))}
      </ol>
      <div className="mt-6">{children}</div>
    </div>
  );
}
