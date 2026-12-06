import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
};

/** Consistent eyebrow + title + intro block used by every section. */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-xl"}>
      <p
        className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-neon-400 ${centered ? "justify-center" : ""}`}
      >
        <span className="neon-line w-8" />
        {eyebrow}
      </p>
      <h2
        className={`mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem] neon-tube`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg text-ink-300`}>
          {description}
        </p>
      )}
    </div>
  );
}
