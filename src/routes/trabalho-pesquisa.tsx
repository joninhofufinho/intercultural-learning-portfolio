import { createFileRoute } from "@tanstack/react-router";
import { trabalhoPesquisa as t, type FasePesquisa } from "@/content/portfolio";
import { SectionBody, SectionHero, SectionPager, sectionHead } from "@/components/site/SectionLayout";

export const Route = createFileRoute("/trabalho-pesquisa")({
  head: () =>
    sectionHead(
      "Trabalho de Pesquisa",
      "Projeto Colibri: investigação participativa sobre interculturalidade e inclusão no Instituto de Educação da Universidade de Lisboa.",
    ),
  component: TrabalhoPesquisa,
});

function FaseCard({ f }: { f: FasePesquisa }) {
  return (
    <li className="h-fit rounded-sm bg-card p-6 shadow-paper">
      <p className="kicker text-primary">{f.numero}</p>
      <h3 className="mt-2 text-xl font-medium">{f.titulo}</h3>
      <p className="mt-2 leading-relaxed text-muted-foreground">{f.texto}</p>
      {f.itens.length > 0 ? (
        <ul className="mt-4 space-y-2 text-sm">
          {f.itens.map((i) => (
            <li key={i} className="flex gap-3 leading-relaxed">
              <span aria-hidden className="font-serif text-primary">
                ✦
              </span>
              <span>{i}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

function TrabalhoPesquisa() {
  return (
    <>
      <SectionHero
        path="/trabalho-pesquisa"
        lead={t.tema}
        imageAlt="Mesa de pesquisa com mapa antigo, lupa, fichas e artigos"
      >
        {/* Título, objetivos e ficha, debaixo do título da secção */}
        <section aria-labelledby="titulo-pesquisa" className="mt-10 border-t border-border pt-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              <p className="kicker text-primary">Título</p>
              <h2
                id="titulo-pesquisa"
                className="mt-3 text-3xl font-medium leading-snug text-foreground sm:text-4xl"
              >
                {t.titulo}
              </h2>

              <p className="kicker mt-8 text-primary">Objetivos</p>
              <ul className="mt-3 max-w-2xl space-y-3">
                {t.objetivos.map((o) => (
                  <li key={o} className="flex gap-4 leading-relaxed text-muted-foreground">
                    <span aria-hidden className="font-serif text-xl text-primary">
                      ✦
                    </span>
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:col-span-4">
              <div className="border-l-2 border-primary bg-card p-6 shadow-paper">
                <p className="kicker text-muted-foreground">Ficha do trabalho</p>
                <dl className="mt-4 space-y-4 text-sm">
                  <div>
                    <dt className="kicker text-primary">Tema</dt>
                    <dd className="mt-1 font-semibold leading-relaxed">{t.tema}</dd>
                  </div>
                  <div>
                    <dt className="kicker text-primary">Subtemas</dt>
                    <dd className="mt-1 font-semibold leading-relaxed">{t.subtemas}</dd>
                  </div>
                  <div>
                    <dt className="kicker text-primary">Grupo</dt>
                    <dd className="mt-1 font-semibold leading-relaxed">{t.grupo}</dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </section>
      </SectionHero>

      <SectionBody>
        <div className="border-y-2 border-foreground py-8">
          <p className="kicker text-primary">Metodologia</p>
          <p className="mt-3 max-w-4xl font-serif text-2xl italic leading-snug">{t.metodologia}</p>
        </div>

        <h2 className="mt-14 text-4xl font-medium">Fases do trabalho</h2>

        <ol className="mt-6 grid gap-6 md:grid-cols-2">
          {t.fases.slice(0, 2).map((f) => (
            <FaseCard key={f.numero} f={f} />
          ))}
        </ol>

        <div className="mt-6 rounded-sm bg-secondary p-8 text-secondary-foreground">
          <p className="kicker opacity-75">Subtema do meu grupo</p>
          <p className="mt-3 max-w-4xl font-serif text-2xl italic leading-snug">{t.subtema}</p>
          <p className="mt-4 kicker opacity-75">{t.grupo}</p>
        </div>

        <ol className="mt-6 grid gap-6 md:grid-cols-2">
          {t.fases.slice(2, 3).map((f) => (
            <FaseCard key={f.numero} f={f} />
          ))}
        </ol>

        <section
          aria-labelledby="guiao-entrevista"
          className="mt-6 rounded-sm border-l-2 border-primary bg-secondary p-8 text-secondary-foreground shadow-paper"
        >
          <p id="guiao-entrevista" className="kicker text-primary">
            {t.guiao.titulo}
          </p>
          <ol className="mt-4 space-y-4">
            {t.guiao.perguntas.map((p, i) => (
              <li key={p} className="flex gap-4 leading-relaxed">
                <span aria-hidden className="font-serif text-xl text-primary">
                  {i + 1}.
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ol>

          <p className="kicker mt-8 text-muted-foreground">{t.guiao.subtema}</p>
          <p className="mt-3 text-sm text-muted-foreground">Exemplos:</p>
          <ul className="mt-3 space-y-3">
            {t.guiao.exemplos.map((e) => (
              <li key={e} className="flex gap-3 leading-relaxed">
                <span aria-hidden className="font-serif text-primary">
                  ✦
                </span>
                <span>{e}</span>
              </li>
            ))}
          </ul>
        </section>

        <ol className="mt-6 grid gap-6 md:grid-cols-2">
          {t.fases.slice(3).map((f) => (
            <FaseCard key={f.numero} f={f} />
          ))}
        </ol>
      </SectionBody>

      <SectionPager path="/trabalho-pesquisa" />
    </>
  );
}
