import { GeometricBackground } from "@/components/GeometricBackground";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative">
      <GeometricBackground />
      <Hero />
      <Skills />
      <Contact />
    </main>
  );
}
