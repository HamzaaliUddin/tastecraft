import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { galleryImages } from "@/lib/data/gallery";

export function Gallery() {
  return (
    <section id="gallery" className="relative py-20 sm:py-28">
      <Container size="xl">
        <SectionHeading
          eyebrow="From the Kitchen"
          title="A few moments from the room."
          description="Photos from recent services — the room, the plates, the people behind both."
        />

        <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 md:grid-cols-4">
          {galleryImages.map((image, idx) => {
            const isLarge = idx === 0 || idx === 4;
            return (
              <figure
                key={image.id}
                className={`group relative overflow-hidden rounded-2xl bg-stone-200 ${
                  isLarge ? "row-span-2 md:col-span-2" : ""
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {image.caption ? (
                  <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-stone-950/80 via-stone-950/30 to-transparent p-4 text-sm text-stone-50 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {image.caption}
                  </figcaption>
                ) : null}
              </figure>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
