import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { DemoBlock } from "@/components/landing/DemoBlock";
import { SocialProof } from "@/components/landing/SocialProof";
import { Reviews } from "@/components/landing/Reviews";
import { Stats } from "@/components/landing/Stats";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-bg-primary">
      <Header />
      <Hero />
      <DemoBlock />
      <SocialProof />
      <Reviews />
      <Stats />
      <Footer />
    </div>
  );
}
