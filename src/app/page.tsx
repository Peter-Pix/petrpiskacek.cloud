import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import AppGrid from "@/components/AppGrid";
import HomeSell from "@/components/HomeSell";
import CaseStudy from "@/components/CaseStudy";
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

      <div id="case-studies" className="scroll-mt-16" />
      <CaseStudy
        id="karel"
        eyebrow="Případová studie · automatizace e-mailové agendy"
        title="Karel Robot"
        lead="Nejen e-mailový administrátor. Systém, který pozná, co je důležité, a zbytek vyřídí."
        problem="Rutinní pošta zabírala čas, který měl patřit skutečné práci."
        solution="Agent e-maily čte, třídí a navrhuje další krok. Důležité zprávy, faktury i newslettery mají vlastní pravidla; člověk kontrolu nepouští."
        result="Místo hodin třídění je ráno hotovo. Nástroj běží a je veřejně dostupný k vyzkoušení."
        tags={["AI agent", "pravidla", "e-mail workflow"]}
        href="https://karel.petrpiskacek.cloud"
        external
        cta="Vyzkoušet Karla"
        portalToken={portalToken}
      />
      <CaseStudy
        id="4rap"
        eyebrow="Případová studie · znalostní graf"
        title="4rap.cz"
        lead="Jak vzniká znalostní graf české rapové scény a jak se propojují data."
        problem="Česká rapová scéna neměla společný zdroj. Data byla roztříštěná mezi weby, profily a poznámkami."
        solution="Znalostní graf propojuje interprety, alba, tracky a události. Obsah vzniká a ověřuje se pomocí AI agentů."
        result="10 350 entit a 40 295 vazeb. Z nuly do první desítky Googlu — pomocí AI agentů."
        tags={["datová architektura", "automatizace", "AI"]}
        href="https://4rap.cz"
        external
        cta="Prohlédnout 4rap"
        portalToken={portalToken}
        flip
      />
      <CaseStudy
        id="sparring"
        eyebrow="Případová studie · agentní workflow"
        title="Sparring"
        lead="Jak z neurčitého nápadu vznikne konkrétní projektový plán."
        problem="Nápad je pocit, ne plán. Bez struktury se projekt nerozjede."
        solution="Agent se doptá na cíl, rozsah a omezení, pak navrhne jádro, stack, náklady a postup."
        result="Z jedné věty vznikne konkrétní návrh, se kterým se dá pracovat dál."
        tags={["agentní workflow", "analýza", "rozhodování"]}
        href="/challenge"
        cta="Vyzkoušet Sparring"
        portalToken={portalToken}
      />

      <AppGrid ids={["docbot", "flash-ui", "terminall", "kasparov"]} portalToken={portalToken} />
      <HomeSell />
      <Footer />
    </main>
  );
}
