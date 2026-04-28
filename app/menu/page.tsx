import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { MenuShowcase } from "@/components/sections/MenuShowcase";
import { ChefSpecials } from "@/components/sections/ChefSpecials";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "The full TasteCraft menu — starters, mains, desserts and drinks, served with what's good this season.",
};

export default function MenuPage() {
  return (
    <>
      <section className="relative pt-12 pb-4 sm:pt-20">
        <Container size="xl">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
              The Menu
            </span>
            <h1 className="mt-3 font-serif text-4xl leading-tight tracking-tight text-stone-900 sm:text-5xl md:text-6xl">
              What&apos;s on the boards this week.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
              Our menu shifts with the seasons and the producers we work with —
              this is what the kitchen has been cooking lately.
            </p>
          </div>
        </Container>
      </section>

      <MenuShowcase variant="full" />
      <ChefSpecials />
    </>
  );
}
