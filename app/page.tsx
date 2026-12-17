import { Features } from "@/components/sections/features";
import { Hero } from "@/components/sections/hero";
import { Highlights } from "@/components/sections/highlights";
import { Testimonials } from "@/components/sections/testimonials";

export default function Home() {
  return (
    <main>
      <Hero />
      <Highlights />
      <Features />
      <Testimonials />
    </main>
  );
}
