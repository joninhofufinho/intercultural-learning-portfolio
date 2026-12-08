import { createFileRoute } from "@tanstack/react-router";
import { trabalhoGrupo as t } from "@/content/portfolio";
import { SectionBody, SectionHero, SectionPager, sectionHead } from "@/components/site/SectionLayout";

export const Route = createFileRoute("/trabalho-grupo")({
  head: () =>
    sectionHead(
      "Trabalho de Grupo",
      "Contributos da comunicação não-verbal na integração social, cultural e educativa de imigrantes numa perspetiva de multiculturalidade — estudo de caso de Caetano & Mira (2012).",
    ),
  component: TrabalhoGrupo,
});

function TrabalhoGrupo() {
  return (
    <>
      <SectionHero
        path="/trabalho-grupo"
        lead="Um estudo de caso sobre a forma como gestos, olhares, tempos e tons de voz ajudam — ou dificultam — a integração de quem chega de outra cultura."
        imageAlt="Grupo de estudantes a analisar fotografias e fichas de um estudo de caso"
      />
      <SectionBody>
        <h2 className="max-w-4xl text-4xl font-medium leading-tight sm:text-5xl">{t.titulo}</h2>
        <p className="mt-3 kicker text-muted-foreground">{t.subtitulo}</p>
        <a
          href={t.pdf}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-deep"
        >
          Ler o estudo (PDF) →
        </a>

        <div className="mt-12 border-y-2 border-foreground py-8">
          <p className="kicker text-primary">Pergunta de partida</p>
          <p className="mt-3 max-w-4xl font-serif text-2xl italic leading-snug">{t.pergunta}</p>
        </div>

        <h3 className="mt-14 text-2xl font-medium">Metodologia</h3>
        <ol className="mt-6 grid gap-8 md:grid-cols-3">
          {t.metodologia.map((m) => (
            <li key={m.etapa}>
              <span className="kicker text-primary">{m.etapa}</span>
              <p className="mt-2 leading-relaxed text-muted-foreground">{m.texto}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="text-2xl font-medium">Principais resultados</h3>
            <ul className="mt-5 space-y-4">
              {t.resultados.map((r) => (
                <li key={r} className="flex gap-4 border-b border-border pb-4">
                  <span aria-hidden className="font-serif text-xl text-primary">
                    ✦
                  </span>
                  <span className="leading-relaxed">{r}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-sm bg-ink p-8 text-ink-foreground">
              <p className="kicker opacity-75">Conclusão</p>
              <p className="mt-3 font-serif text-lg leading-relaxed">{t.conclusao}</p>
            </div>
            <h4 className="kicker mt-8 text-muted-foreground">Referências</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {t.referencias.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </div>

        <section aria-labelledby="reflexao-grupo" className="mt-16 border-t-2 border-foreground pt-10">
          <p id="reflexao-grupo" className="kicker text-primary">
            {t.reflexao.titulo}
          </p>
          <div className="prose-editorial mt-6 max-w-3xl">
            {t.reflexao.blocos.map((p, i) => (
              <p key={i} className={i === 0 ? "drop-cap" : ""}>
                {p}
              </p>
            ))}
          </div>
          <p className="mt-8 max-w-3xl border-l-2 border-primary bg-card p-6 font-serif text-xl italic leading-relaxed text-foreground">
            {t.reflexao.fecho}
          </p>
        </section>

        <section aria-labelledby="notas-metodologia" className="mt-14">
          <p id="notas-metodologia" className="kicker text-primary">
            {t.notasMetodologia.titulo}
          </p>
          <div className="prose-editorial mt-6 max-w-3xl">
            {t.notasMetodologia.blocos.map((p, i) => (
              <p key={i}>
                {p}
              </p>
            ))}
          </div>
        </section>
      </SectionBody>
      <SectionPager path="/trabalho-grupo" />
    </>
  );
}
