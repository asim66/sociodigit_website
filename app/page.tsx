
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Benefits } from "@/components/sections/Benefits";
import { Process } from "@/components/sections/Process";
import { Impact } from "@/components/sections/Impact";
import { Testimonials } from "@/components/sections/Testimonials";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { CTA } from "@/components/sections/CTA";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-neon-blue/30 selection:text-neon-blue">
      <Hero />
      <Benefits />
      <Services />
      <Process />
      <Impact />
      <Testimonials />
      <CaseStudies />
      <CTA />
      <Footer />
    </main>
  );
}
