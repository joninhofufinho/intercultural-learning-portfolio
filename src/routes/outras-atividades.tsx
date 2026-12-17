import { createFileRoute } from "@tanstack/react-router";
import { outrasAtividades } from "@/content/portfolio";
import { SectionBody, SectionHero, SectionPager, sectionHead } from "@/components/site/SectionLayout";

export const Route = createFileRoute("/outras-atividades")({
  head: () => sectionHead("Outras Atividades", "Outras atividades desenvolvidas na unidade curricular de Educação Intercultural e Mediação."),
  component: OutrasAtividades,
});

function OutrasAtividades() {
  const p = outrasAtividades.posicionamento;
  const m = outrasAtividades.mediacao;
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
        <section aria-labelledby="mediacao" className="mt-20 border-t-2 border-foreground pt-10">
          <h2 id="mediacao" className="max-w-4xl text-4xl font-medium leading-tight sm:text-5xl">
            {m.titulo}
          </h2>
          <div className="mt-10 max-w-3xl">
            <h3 className="font-serif text-2xl text-primary">{m.definicao.titulo}</h3>
            <p className="mt-4 text-lg leading-relaxed">{m.definicao.texto}</p>
          </div>
          <div className="mt-12 grid gap-10 lg:grid-cols-[3fr_2fr]">
            <section aria-labelledby="objetivos-mediacao">
              <h3 id="objetivos-mediacao" className="text-3xl font-medium">
                {m.objetivos.titulo}
              </h3>
              <ul className="mt-6 space-y-4 text-lg leading-relaxed">
                {m.objetivos.itens.map((item) => (
                  <li key={item} className="border-l-2 border-primary pl-4">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="principios-mediacao" className="h-fit bg-secondary p-6 text-secondary-foreground">
              <h3 id="principios-mediacao" className="text-3xl font-medium">
                {m.principios.titulo}
              </h3>
              <p className="mt-4 leading-relaxed">{m.principios.texto}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {m.principios.itens.map((item) => (
                  <li key={item} className="border-l-2 border-primary pl-4 font-serif text-xl">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>
          <section aria-labelledby="mediacao-comunitaria" className="mt-14 border-t-2 border-foreground pt-10">
            <h3 id="mediacao-comunitaria" className="text-3xl font-medium">
              {m.comunitaria.titulo}
            </h3>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed">{m.comunitaria.texto}</p>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {m.comunitaria.itens.map((tipo) => (
                <article key={tipo.titulo} className="border-t-2 border-primary pt-5">
                  <h4 className="font-serif text-2xl text-primary">{tipo.titulo}</h4>
                  <p className="mt-3 leading-relaxed">{tipo.texto}</p>
                </article>
              ))}
            </div>
          </section>
          <div className="mt-14">
            <h3 className="text-3xl font-medium">{m.vertentes.titulo}</h3>
            <div className="mt-6 grid gap-8 md:grid-cols-3">
              {m.vertentes.itens.map((vertente) => (
                <article key={vertente.titulo} className="border-t-2 border-primary pt-5">
                  <h4 className="font-serif text-2xl text-primary">{vertente.titulo}</h4>
                  <p className="mt-3 leading-relaxed">{vertente.texto}</p>
                </article>
              ))}
            </div>
          </div>
          <section aria-labelledby="referencias-mediacao" className="mt-14">
            <h3 id="referencias-mediacao" className="text-3xl font-medium">
              {m.referencias.titulo}
            </h3>
            <ul className="mt-6 max-w-4xl space-y-6">
              {m.referencias.itens.map((referencia) => (
                <li key={referencia.url} className="border-l-2 border-primary pl-4 leading-relaxed">
                  <p>{referencia.texto}</p>
                  <a
                    href={referencia.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-block break-all text-primary underline underline-offset-4"
                  >
                    {referencia.url}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </section>
      </SectionBody>
      <SectionPager path="/outras-atividades" />
    </>
  );
}
