import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import AppGrid from "@/components/AppGrid";
import HomeSell from "@/components/HomeSell";
import ClosingCTA from "@/components/ClosingCTA";
import { Footer } from "@piskacek/ui";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const rawToken = params.openclaw_portal;
  const portalToken = Array.isArray(rawToken) ? rawToken[0] : rawToken;
  return (
    <main className="relative">
      <Nav />
      <Hero />

      {/* Jádro — nástroje, které nastavují laťku */}
      <AppGrid ids={["karel", "4rap", "docbot"]} portalToken={portalToken} />

      <HomeSell />

      {/* Rychlost a duše — kreativní a agilní nástroje */}
      <AppGrid ids={["sparring", "flash-ui", "terminall"]} portalToken={portalToken} />

      <ClosingCTA />

      <Footer />
    </main>
  );
}
