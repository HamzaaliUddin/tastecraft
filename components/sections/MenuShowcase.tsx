"use client";

import { useMemo, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FoodCard } from "@/components/ui/FoodCard";
import { Button } from "@/components/ui/Button";
import { menuCategories, menuItems } from "@/lib/data/menu";
import type { MenuCategoryId } from "@/types";
import { cn } from "@/lib/utils/cn";

interface MenuShowcaseProps {
  variant?: "preview" | "full";
  initialCategory?: MenuCategoryId;
}

export function MenuShowcase({
  variant = "preview",
  initialCategory = "starters",
}: MenuShowcaseProps) {
  const [active, setActive] = useState<MenuCategoryId>(initialCategory);

  const items = useMemo(
    () => menuItems.filter((item) => item.category === active),
    [active],
  );

  const isPreview = variant === "preview";
  const visible = isPreview ? items.slice(0, 3) : items;

  return (
    <section id="menu" className="relative py-20 sm:py-28">
      <Container size="xl">
        <SectionHeading
          eyebrow="The Menu"
          title={isPreview ? "Taste the season." : "On the menu this season."}
          description={
            isPreview
              ? "A glimpse of what's on the boards tonight. The full menu changes with the produce."
              : "All dishes are crafted in-house. Tell us about allergies — we'll take care of you."
          }
        />

        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {menuCategories.map((cat) => {
            const isActive = active === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(cat.id)}
                className={cn(
                  "relative rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300",
                  isActive
                    ? "border-amber-600 bg-amber-600 text-white shadow-md shadow-amber-900/15"
                    : "border-stone-300 bg-white text-stone-700 hover:border-amber-600/50 hover:text-amber-700",
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <p className="mt-4 text-center text-sm italic text-stone-500">
          {menuCategories.find((c) => c.id === active)?.description}
        </p>

        {isPreview ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="mt-12 grid gap-x-10 gap-y-2 md:grid-cols-2">
            {visible.map((item) => (
              <FoodCard key={item.id} item={item} variant="row" />
            ))}
          </div>
        )}

        {isPreview ? (
          <div className="mt-12 flex justify-center">
            <Button href="/menu" variant="outline" size="lg">
              See full menu →
            </Button>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
