import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ReservationForm } from "@/components/sections/ReservationForm";
import { siteConfig } from "@/lib/data/siteConfig";

export function Reservation() {
  return (
    <section id="reservation" className="relative py-20 sm:py-28">
      <Container size="xl">
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Book a Table"
              title="An evening here, made yours."
              description="Tables open 30 days out. For parties of 7 or more, drop us an email and we'll arrange a private booking."
            />

            <div className="mt-10 space-y-6">
              <div className="rounded-2xl border border-stone-200 bg-stone-50/60 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                  Direct line
                </p>
                <p className="mt-2 font-serif text-2xl text-stone-900">
                  {siteConfig.phone}
                </p>
                <p className="mt-1 text-sm text-stone-600">
                  Walk-ins welcome at the bar from 5pm.
                </p>
              </div>

              <ul className="space-y-3 text-sm text-stone-600">
                {siteConfig.hours.map((h) => (
                  <li key={h.day} className="flex items-start justify-between gap-4 border-b border-dashed border-stone-200 pb-3">
                    <span className="font-medium text-stone-900">{h.day}</span>
                    <span>{h.open}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ReservationForm />
        </div>
      </Container>
    </section>
  );
}
