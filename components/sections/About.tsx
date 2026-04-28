import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const aboutImage =
  "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1100&q=80";
const aboutImageAlt =
  "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80";

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <Container size="xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-xl">
              <Image
                src={aboutImage}
                alt="Chef plating a course at the pass"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-6 hidden aspect-square w-48 overflow-hidden rounded-3xl border-8 border-stone-50 shadow-xl sm:block lg:-right-10 lg:w-56">
              <Image
                src={aboutImageAlt}
                alt="Sourdough loaves on a wooden board"
                fill
                sizes="224px"
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Story"
              title="A neighborhood kitchen with a long memory."
              description="What began as a six-seat counter in 2014 has grown into the room you'll dine in tonight — but the philosophy has never moved. Cook with what's good. Trust the producer. Let the plate be quieter than the room."
            />

            <div className="mt-8 grid grid-cols-2 gap-6 text-sm sm:gap-8">
              <div>
                <p className="font-serif text-3xl text-amber-700">11</p>
                <p className="mt-1 text-stone-600">Years cooking together</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-amber-700">42</p>
                <p className="mt-1 text-stone-600">Local farms & growers</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-amber-700">7</p>
                <p className="mt-1 text-stone-600">Seasonal menus a year</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-amber-700">★★</p>
                <p className="mt-1 text-stone-600">Guide rating, 3 yrs running</p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button href="/about" variant="outline">
                Read our story
              </Button>
              <Button href="/menu" variant="ghost">
                See what&apos;s on the plate today →
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
