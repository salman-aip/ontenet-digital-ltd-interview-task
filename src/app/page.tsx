import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/sections/hero";

export default function Home() {
  return (
    <main className="bg-coal text-white">
      <Navbar />
      <Hero />
    </main>
  );
}
