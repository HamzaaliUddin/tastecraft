import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/data/siteConfig";

export function Contact() {
  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <Container size="xl">
        <SectionHeading
          eyebrow="Find Us"
          title="The room is in Old Town."
          description="A quiet street, a green door, a candlelit window. We're easy to spot once you're close."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-10">
          <div className="rounded-3xl bg-stone-900 p-8 text-stone-100 sm:p-10">
            <h3 className="font-serif text-2xl text-stone-50">Visit & say hello</h3>
            <dl className="mt-8 space-y-6 text-sm">
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.25em] text-amber-300">
                  Address
                </dt>
                <dd className="mt-1 text-base text-stone-200">
                  {siteConfig.address}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.25em] text-amber-300">
                  Phone
                </dt>
                <dd className="mt-1 text-base text-stone-200">
                  <a href={`tel:${siteConfig.phone}`} className="hover:text-amber-300">
                    {siteConfig.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.25em] text-amber-300">
                  Email
                </dt>
                <dd className="mt-1 text-base text-stone-200">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="hover:text-amber-300"
                  >
                    {siteConfig.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.25em] text-amber-300">
                  Transit
                </dt>
                <dd className="mt-1 text-base text-stone-200">
                  Old Town Station, Exit B — 4 minutes on foot.
                </dd>
              </div>
            </dl>
          </div>

          <div className="relative overflow-hidden rounded-3xl ring-1 ring-stone-900/10">
            <div className="aspect-[16/11] w-full bg-stone-200">
              <iframe
                title="Map showing the location of TasteCraft"
                src={siteConfig.mapEmbedSrc}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-stone-50/95 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-stone-900 shadow-md backdrop-blur">
              <span aria-hidden className="h-2 w-2 rounded-full bg-amber-600" />
              {siteConfig.name}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
