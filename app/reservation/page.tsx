import type { Metadata } from "next";
import { Reservation } from "@/components/sections/Reservation";
import { Contact } from "@/components/sections/Contact";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Reservation",
  description:
    "Book a table at TasteCraft. Tables open 30 days out — for parties of 7 or more, drop us an email.",
};

export default function ReservationPage() {
  return (
    <>
      <section className="relative pt-12 pb-4 sm:pt-20">
        <Container size="xl">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
              Book a Table
            </span>
            <h1 className="mt-3 font-serif text-4xl leading-tight tracking-tight text-stone-900 sm:text-5xl md:text-6xl">
              An evening here, made yours.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
              Pick a time, leave us a note, and we&apos;ll have the table
              candle lit when you arrive.
            </p>
          </div>
        </Container>
      </section>

      <Reservation />
      <Contact />
    </>
  );
}
