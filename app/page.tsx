import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Services } from "@/components/services";
import { About } from "@/components/about";
import { Process } from "@/components/process";
import { Projects } from "@/components/projects";
import { Coverage } from "@/components/coverage";
import { Testimonials } from "@/components/testimonials";
import { Faq } from "@/components/faq";
import { CallToAction } from "@/components/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Services />
      <About />
      <Process />
      <Projects />
      <Coverage />
      <Testimonials />
      <Faq />
      <CallToAction />
    </>
  );
}
