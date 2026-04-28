import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import { formatPrice } from "@/lib/utils/format";
import type { MenuItem } from "@/types";
import { Badge } from "./Badge";

interface FoodCardProps {
  item: MenuItem;
  variant?: "stacked" | "row";
  priority?: boolean;
}

export function FoodCard({ item, variant = "stacked", priority = false }: FoodCardProps) {
  if (variant === "row") {
    return (
      <article className="group flex items-start gap-5 rounded-2xl p-3 transition-colors hover:bg-stone-900/[0.03]">
        <div className="relative h-24 w-24 flex-none overflow-hidden rounded-xl sm:h-28 sm:w-28">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 96px, 112px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h3 className="font-serif text-lg text-stone-900">{item.name}</h3>
            <span className="text-sm font-semibold tracking-wide text-amber-700">
              {formatPrice(item.price)}
            </span>
          </div>
          <p className="mt-1 line-clamp-2 text-sm text-stone-600">
            {item.description}
          </p>
          {item.tags && item.tags.length > 0 ? (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <Badge key={tag} tag={tag} />
              ))}
            </div>
          ) : null}
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-stone-900/5",
        "transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:ring-amber-600/30",
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {item.isChefSpecial ? (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-stone-900/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-300 backdrop-blur">
            <span aria-hidden>★</span> Chef&apos;s Special
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-xl text-stone-900">{item.name}</h3>
          <span className="text-base font-semibold text-amber-700">
            {formatPrice(item.price)}
          </span>
        </div>
        <p className="mt-2 line-clamp-2 text-sm text-stone-600">
          {item.description}
        </p>
        {item.tags && item.tags.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <Badge key={tag} tag={tag} />
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
