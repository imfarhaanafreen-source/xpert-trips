import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { TrustBar } from "@/components/trust-bar";
import { Experiences } from "@/components/experiences";
import { WhyChooseUs } from "@/components/why-choose-us";
import { HowItWorks } from "@/components/how-it-works";
import { Testimonials } from "@/components/testimonials";
import { PowerCTA } from "@/components/power-cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TrustBar />
      <Experiences />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <PowerCTA />
      <Footer />
    </main>
  );
}
