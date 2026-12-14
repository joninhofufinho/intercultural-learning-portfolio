import { createFileRoute } from "@tanstack/react-router";
import { SectionBody, SectionHero, SectionPager, sectionHead } from "@/components/site/SectionLayout";

export const Route = createFileRoute("/outras-atividades")({
  head: () => sectionHead("Outras Atividades", "Outras atividades desenvolvidas na unidade curricular de Educação Intercultural e Mediação."),
  component: OutrasAtividades,
});

function OutrasAtividades() {
  return (
    <>
      <SectionHero path="/outras-atividades" imageAlt="" />
      <SectionBody>
        <p className="max-w-2xl text-lg text-muted-foreground">Em breve.</p>
      </SectionBody>
      <SectionPager path="/outras-atividades" />
    </>
  );
}
