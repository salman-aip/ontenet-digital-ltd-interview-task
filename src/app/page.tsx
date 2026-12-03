import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/sections/hero";
import { Since } from "@/components/sections/since";

export default function Home() {
  return (
    <main className="bg-coal text-white">
      <Navbar />
      <Hero />
      <Since />
    </main>
  );
}
