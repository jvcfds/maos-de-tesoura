import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { Audience } from "@/components/sections/audience";
import { Comparison } from "@/components/sections/comparison";
import { Demo } from "@/components/sections/demo";
import { Testimonials } from "@/components/sections/testimonials";
import { Pricing } from "@/components/sections/pricing";
import { Footer } from "@/components/sections/footer";

export default function Page() {
  return (
    <>
      {/* HERO FULL WIDTH */}
      <Hero />

      {/* RESTO DA PÁGINA — FUNDO PRETO FULL WIDTH */}
      <div className="bg-black">
        <main className="mx-auto max-w-7xl px-6">
          <Features />
          <Audience />
          <Comparison />
          <Demo />
          <Testimonials />
          <Pricing />
        </main>
      </div>

      <Footer />
    </>
  );
}