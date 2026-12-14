import { createFileRoute } from "@tanstack/react-router";
import { outrasAtividades } from "@/content/portfolio";
import { SectionBody, SectionHero, SectionPager, sectionHead } from "@/components/site/SectionLayout";

export const Route = createFileRoute("/outras-atividades")({
  head: () => sectionHead("Outras Atividades", "Outras atividades desenvolvidas na unidade curricular de Educação Intercultural e Mediação."),
  component: OutrasAtividades,
});

function OutrasAtividades() {
  const p = outrasAtividades.posicionamento;
  return (
    <>
      <SectionHero path="/outras-atividades" imageAlt="" />
      <SectionBody>
        <h2 className="max-w-4xl text-4xl font-medium leading-tight sm:text-5xl">{p.titulo}</h2>
        <div className="mt-10 max-w-3xl">
          <p className="kicker text-primary">Eu…</p>
          <p className="mt-3 text-lg leading-relaxed">{p.eu}</p>
        </div>
        <div className="mt-12 max-w-3xl space-y-10">
          {p.blocos.map((b) => (
            <div key={b.mote} className="border-l-2 border-primary pl-6">
              <p className="font-serif text-2xl italic text-primary">{b.mote}</p>
              <div className="mt-3 space-y-4 text-lg leading-relaxed">
                {b.texto.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-12 max-w-3xl rounded-sm bg-secondary p-8 font-serif text-xl italic leading-relaxed text-secondary-foreground">
          {p.fecho}
        </p>
      </SectionBody>
      <SectionPager path="/outras-atividades" />
    </>
  );
}
