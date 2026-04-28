import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FoodCard } from "@/components/ui/FoodCard";
import { chefSpecials } from "@/lib/data/menu";

export function ChefSpecials() {
  return (
    <section className="relative py-20 sm:py-28">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-amber-50/60 via-stone-50 to-stone-50"
      />
      <Container size="xl">
        <SectionHeading
          eyebrow="Chef's Specials"
          title="Tonight, off the pass."
          description="A short list of the dishes the kitchen is most proud of this week — driven by what the farms sent over on Tuesday."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {chefSpecials.map((item, idx) => (
            <FoodCard key={item.id} item={item} priority={idx === 0} />
          ))}
        </div>
      </Container>
    </section>
  );
}
