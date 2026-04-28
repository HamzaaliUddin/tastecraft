import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/data/siteConfig";

const heroImage =
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1800&q=80";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src={heroImage}
          alt="A candlelit table set for dinner service"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-stone-950/80 via-stone-950/60 to-stone-950/85"
        />
      </div>

      <Container size="xl" className="relative">
        <div className="grid min-h-[calc(100vh-5rem)] grid-cols-1 items-center gap-12 py-16 lg:py-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-3 rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-amber-200 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
              Open for dinner & weekend brunch
            </span>

            <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-tight text-stone-50 sm:text-6xl md:text-7xl lg:text-[5.25rem]">
              {siteConfig.name}
              <span className="mt-3 block font-serif text-2xl italic text-amber-300/90 sm:text-3xl md:text-4xl">
                {siteConfig.tagline}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-300 sm:text-lg">
              {siteConfig.description}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button href="/reservation" size="lg">
                Reserve a Table
                <span aria-hidden>→</span>
              </Button>
              <Button href="/menu" variant="outline" size="lg" className="border-stone-100/30 bg-stone-50/5 text-stone-50 hover:bg-stone-50/10 hover:border-amber-300 hover:text-amber-300">
                Explore the Menu
              </Button>
            </div>

            <dl className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-stone-50/15 pt-8 text-stone-200">
              {[
                { k: "Est.", v: "2014" },
                { k: "Tasting", v: "7 Course" },
                { k: "Awards", v: "★★ Guide" },
              ].map((s) => (
                <div key={s.k}>
                  <dt className="text-[10px] uppercase tracking-[0.25em] text-amber-300/80">
                    {s.k}
                  </dt>
                  <dd className="mt-1 font-serif text-2xl text-stone-50">
                    {s.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>

      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex justify-center">
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-stone-50/30 p-1.5">
          <span className="block h-2 w-0.5 animate-bounce rounded-full bg-amber-300/80" />
        </span>
      </div>
    </section>
  );
}
