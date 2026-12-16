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
        <section aria-labelledby="mapeamento" className="mt-16 border-t-2 border-foreground pt-10">
          <h3 id="mapeamento" className="text-3xl font-medium">{p.mapeamento.titulo}</h3>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed">{p.mapeamento.texto}</p>
          <div className="mt-6 max-w-3xl border-l-2 border-primary bg-card p-6 shadow-paper">
            <h4 className="kicker text-primary">{p.mapeamento.leituraApoio.titulo}</h4>
            <p className="mt-3 leading-relaxed">{p.mapeamento.leituraApoio.referencia}</p>
            <a href={p.mapeamento.leituraApoio.doi} target="_blank" rel="noopener noreferrer" className="mt-2 block break-all text-primary underline underline-offset-4">
              {p.mapeamento.leituraApoio.doi}
            </a>
            <a href={p.mapeamento.leituraApoio.pdf} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex rounded-sm bg-primary px-5 py-3 font-semibold text-primary-foreground">
              {p.mapeamento.leituraApoio.botao}
            </a>
          </div>
          <div className="mt-8 grid items-start gap-8 md:grid-cols-[3fr_2fr]">
            <img
              src={p.mapeamento.colagemPessoal.src}
              alt="Colagem de Joni sobre a sua posição: rosto drag, rede, grafitis, símbolo trans sobre uma flor e óculos"
              width={p.mapeamento.colagemPessoal.largura}
              height={p.mapeamento.colagemPessoal.altura}
              loading="lazy"
              className="w-full rounded-sm object-cover shadow-paper"
            />
            <div className="space-y-4 text-lg leading-relaxed">
              {p.mapeamento.colagemPessoal.texto.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
          <div className="mt-8 grid items-start gap-6 md:grid-cols-[3fr_2fr]">
            {p.mapeamento.imagens.map((img, i) => (
              <img
                key={img.src}
                src={img.src}
                alt={`Colagem do mapeamento de posição ${i + 1}`}
                width={img.largura}
                height={img.altura}
                loading="lazy"
                className="w-full rounded-sm object-cover shadow-paper"
              />
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed">{p.mapeamento.reflexaoPartilha}</p>
        </section>
      </SectionBody>
      <SectionPager path="/outras-atividades" />
    </>
  );
}
