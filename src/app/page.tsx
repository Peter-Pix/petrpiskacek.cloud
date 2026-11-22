import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import AppGrid from "@/components/AppGrid";
import HomeSell from "@/components/HomeSell";
import ClosingCTA from "@/components/ClosingCTA";
import { Footer } from "@piskacek/ui";

export default function Home() {
  return (
    <main className="relative">
      <Nav />
      <Hero />

      {/* Jádro — nástroje, které nastavují laťku */}
      <AppGrid ids={["karel", "4rap", "docbot"]} />

      <HomeSell />

      {/* Rychlost a duše — kreativní a agilní nástroje */}
      <AppGrid ids={["sparring", "flash-ui", "terminall"]} />

      <ClosingCTA />

      <Footer />
    </main>
  );
}
