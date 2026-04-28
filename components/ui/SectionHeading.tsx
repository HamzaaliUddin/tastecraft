import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  invert?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  invert = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? (
        <span
          className={cn(
            "inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em]",
            invert ? "text-amber-300" : "text-amber-700",
          )}
        >
          <span
            className={cn(
              "h-px w-8",
              invert ? "bg-amber-300" : "bg-amber-700",
            )}
            aria-hidden
          />
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={cn(
          "font-serif text-3xl leading-tight sm:text-4xl md:text-5xl",
          invert ? "text-stone-50" : "text-stone-900",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "max-w-2xl text-base sm:text-lg",
            invert ? "text-stone-300" : "text-stone-600",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
