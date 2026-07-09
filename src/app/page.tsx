import { Contact } from "@/components/sections/contact";
import { FAQ } from "@/components/sections/faq";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Navigation } from "@/components/sections/navigation";
import { Portfolio } from "@/components/sections/portfolio";
import { Pricing } from "@/components/sections/pricing";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { Services } from "@/components/sections/services";
import { Testimonials } from "@/components/sections/testimonials";
import { TrustedBy } from "@/components/sections/trusted-by";
import { WhyChoose } from "@/components/sections/why-choose";
import { CursorGlow } from "@/components/site/cursor-glow";
import { LenisProvider } from "@/components/site/lenis-provider";
import { PageTransition } from "@/components/site/page-transition";

export default function Home() {
  return (
    <LenisProvider>
      <CursorGlow />
      <PageTransition>
        <Navigation />
        <main id="main-content">
          <Hero />
          <TrustedBy />
          <Services />
          <Portfolio />
          <ProcessTimeline />
          <WhyChoose />
          <Testimonials />
          <Pricing />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </PageTransition>
    </LenisProvider>
  );
}
