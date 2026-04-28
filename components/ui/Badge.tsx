import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import type { ItemTag } from "@/types";

const tagStyles: Record<ItemTag, string> = {
  vegetarian: "bg-emerald-50 text-emerald-700 border-emerald-200",
  vegan: "bg-emerald-50 text-emerald-700 border-emerald-200",
  spicy: "bg-rose-50 text-rose-700 border-rose-200",
  "gluten-free": "bg-sky-50 text-sky-700 border-sky-200",
  new: "bg-amber-50 text-amber-800 border-amber-200",
};

const tagLabel: Record<ItemTag, string> = {
  vegetarian: "Veg",
  vegan: "Vegan",
  spicy: "Spicy",
  "gluten-free": "GF",
  new: "New",
};

export function Badge({
  tag,
  children,
  className,
}: {
  tag?: ItemTag;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
        tag ? tagStyles[tag] : "bg-stone-100 text-stone-700 border-stone-200",
        className,
      )}
    >
      {children ?? (tag ? tagLabel[tag] : null)}
    </span>
  );
}
