import Link from "next/link";
import { cn } from "@/lib/utils/cn";

interface LogoProps {
  invert?: boolean;
  className?: string;
}

export function Logo({ invert = false, className }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2 font-serif text-xl tracking-tight",
        invert ? "text-stone-50" : "text-stone-900",
        className,
      )}
    >
      <span
        aria-hidden
        className="grid h-9 w-9 place-items-center rounded-full bg-amber-600 font-serif text-base font-semibold text-white shadow-sm transition-transform group-hover:rotate-12"
      >
        T
      </span>
      <span className="text-2xl">
        Taste<span className="text-amber-600">Craft</span>
      </span>
    </Link>
  );
}
