import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { Pillars } from "@/components/sections/pillars";
import { Workspace } from "@/components/sections/workspace";
import { Method } from "@/components/sections/method";
import { Testimonials } from "@/components/sections/testimonials";
import { CTA } from "@/components/sections/cta";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Pillars />
        <Workspace />
        <Method />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
