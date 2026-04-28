import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data/testimonials";

function StarRating({ value }: { value: number }) {
  return (
    <div
      role="img"
      aria-label={`${value} out of 5 stars`}
      className="flex gap-0.5 text-amber-500"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} aria-hidden className={i < value ? "" : "opacity-25"}>
          ★
        </span>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="relative py-20 sm:py-28">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-stone-50 via-amber-50/40 to-stone-50"
      />
      <Container size="xl">
        <SectionHeading
          eyebrow="Guests"
          title="Kind words from the table."
          description="A handful of notes guests have left after their evening with us."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.id}
              className="group relative flex flex-col rounded-3xl bg-white p-7 shadow-sm ring-1 ring-stone-900/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg"
            >
              <span
                aria-hidden
                className="font-serif text-6xl leading-none text-amber-200 transition-colors group-hover:text-amber-300"
              >
                &ldquo;
              </span>
              <blockquote className="mt-2 flex-1 text-base leading-relaxed text-stone-700">
                {t.quote}
              </blockquote>
              <StarRating value={t.rating} />
              <figcaption className="mt-5 flex items-center gap-3 border-t border-stone-200 pt-5">
                <div className="relative h-11 w-11 overflow-hidden rounded-full bg-stone-200">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-medium text-stone-900">{t.name}</p>
                  <p className="text-xs text-stone-500">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
