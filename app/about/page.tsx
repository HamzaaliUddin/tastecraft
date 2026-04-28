import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Testimonials } from "@/components/sections/Testimonials";
import { Gallery } from "@/components/sections/Gallery";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story of TasteCraft — a neighborhood kitchen built on slow cooking, local farms, and a quiet sense of play.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative pt-12 pb-4 sm:pt-20">
        <Container size="xl">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
              About
            </span>
            <h1 className="mt-3 font-serif text-4xl leading-tight tracking-tight text-stone-900 sm:text-5xl md:text-6xl">
              A small kitchen that took its time.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
              Eleven years in, the things that started us are still the things
              that keep us going — produce that travels less than the diners
              do, and a room that feels lived-in by the second visit.
            </p>
          </div>
        </Container>
      </section>

      <About />
      <Gallery />
      <Testimonials />
    </>
  );
}
