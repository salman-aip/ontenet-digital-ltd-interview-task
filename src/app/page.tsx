import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/sections/hero";
import { Since } from "@/components/sections/since";
import { Flavours } from "@/components/sections/flavours";

export default function Home() {
  return (
    <main className="bg-coal text-white">
      <Navbar />
      <Hero />
      <Since />
      <Flavours />
      <Footer />
    </main>
  );
}
