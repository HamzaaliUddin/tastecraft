import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { ChefSpecials } from "@/components/sections/ChefSpecials";
import { MenuShowcase } from "@/components/sections/MenuShowcase";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Reservation } from "@/components/sections/Reservation";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <ChefSpecials />
      <MenuShowcase variant="preview" />
      <Gallery />
      <Testimonials />
      <Reservation />
      <Contact />
    </>
  );
}
