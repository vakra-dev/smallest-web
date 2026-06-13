import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/home/hero";
import { Features } from "@/components/home/features";
import { WhoItsFor } from "@/components/home/who-its-for";
import { TheMath } from "@/components/home/the-math";
import { WhySmallest } from "@/components/home/why-smallest";
import { HowItWorks } from "@/components/home/how-it-works";
import { BottomCTA } from "@/components/home/bottom-cta";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Features />
        <WhoItsFor />
        <TheMath />
        <WhySmallest />
        <HowItWorks />
        <BottomCTA />
      </main>
      <Footer />
    </>
  );
}
