import { useEffect, useState, type ReactNode } from "react";
import { Link } from "wouter";
import { Menu, ShieldCheck, X } from "lucide-react";

const CHECKOUT_URL = "https://chk.eduzz.com/R9JXK52P0X";
const SITE_URL = "https://www.psicologojorgedias.online/superar-uma-relacao";
const base = (import.meta as any).env?.BASE_URL ?? "/";
const asset = (file: string) => `${base}${file}`;
const sans = { fontFamily: "Inter, system-ui, sans-serif" };
const head = { fontFamily: '"Plus Jakarta Sans", Inter, system-ui, sans-serif' };

const navLinks = [
  ["Aula aberta", "#aula"],
  ["Aulas", "#curso"],
  ["Profissional", "#profissional"],
];

const modules: [string, string[]][] = [
  ["Comece aqui", ["Como usar este curso", "Quando a reflexão deve esperar"]],
  ["Por que ainda penso nessa relação?", ["Pensar na relação não significa querer voltar", "Quando ainda existe contato", "Do que exatamente você sente falta?", "Quando uma explicação ajuda e quando limita"]],
  ["Quando o outro ocupa um lugar grande demais", ["Quando a interpretação do outro ocupa o seu lugar", "Quando a relação vira medida de valor", "O que você esperava que a relação resolvesse?", "Recuperar uma referência própria"]],
  ["Quando a relação é difícil de compreender", ["Quando a proximidade dá lugar à distância", "Quando o alívio parece amor", "Discordar não é o mesmo que invalidar", "Limites, sacrifícios e autonomia", "Um mapa para observar sem diagnosticar"]],
  ["Compreender sem justificar", ["Reconhecer o dano sem exigir perfeição", "Lembranças boas e responsabilidades diferentes", "Rótulos, comportamentos e limites do diagnóstico", "Segurança, reflexão e próximos passos"]],
  ["O que ainda falta entrar nessa história?", ["Compreender sem justificar", "O que você esperava encontrar nessa relação?", "Observar os próprios comportamentos", "O que está sob sua responsabilidade hoje?"]],
  ["Encerrar sem esperar desculpas", ["O fim da relação não depende de uma confissão", "Elaborar é diferente de ruminar", "Recuperar a própria referência", "Segurança, próximos passos e o que começa agora"]],
];


const faqs = [
  ["O curso é em vídeo ou em texto?", "100% em texto, para ler no celular ou no computador, com exercícios práticos."],
  ["Quanto tempo leva?", "A leitura leva cerca de 40 minutos. Os exercícios você faz no seu ritmo."],
  ["É terapia?", "Não. É psicoeducação. Não substitui psicoterapia nem atendimento em situações de risco."],
  ["Serve se eu ainda estou na relação?", "Sim, desde que não exista ameaça, violência, perseguição ou medo de retaliação."],
  ["É um teste para saber se meu ex é narcisista?", "Não. O curso não dá diagnóstico. Ele ajuda você a observar atitudes e padrões sem depender de rótulo."],
  ["Como recebo o acesso?", "Pix ou cartão liberam na hora pela Eduzz (Nutror). Boleto leva de 1 a 3 dias úteis."],
  ["E se eu não gostar?", "Você tem 7 dias para pedir reembolso pela Eduzz."],
];

function track(event: string, params: Record<string, unknown> = {}) {
  const w = window as any;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}

// Leva gclid e UTMs do anúncio até o checkout
function checkoutHref() {
  const url = new URL(CHECKOUT_URL);
  new URLSearchParams(window.location.search).forEach((v, k) => url.searchParams.set(k, v));
  return url.toString();
}

function meta(key: string, content: string, attr = "name") {
  let node = document.querySelector(`meta[${attr}="${key}"]`);
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute(attr, key);
    document.head.appendChild(node);
  }
  node.setAttribute("content", content);
}

function usePageSetup() {
  useEffect(() => {
    const title = "O ex foi embora. E da sua cabeça? | Jorge Dias";
    const description = "Curso em texto, com exercícios, para entender por que uma relação que acabou ainda volta ao pensamento.";
    document.documentElement.lang = "pt-BR";
    document.title = title;
    meta("description", description);
    meta("robots", "index, follow");
    meta("og:title", title, "property");
    meta("og:description", description, "property");
    meta("og:type", "website", "property");
    meta("og:url", SITE_URL, "property");
    meta("og:image", new URL(asset("jorge-banner-frontal.webp"), window.location.origin).href, "property");
    meta("twitter:card", "summary_large_image");

    const add = (tag: string, id: string, props: Record<string, string>) => {
      if (document.getElementById(id)) return;
      document.head.appendChild(Object.assign(document.createElement(tag), { id, ...props }));
    };
    if (!document.querySelector('link[rel="canonical"]'))
      add("link", "sales-canonical", { rel: "canonical", href: SITE_URL });
    add("link", "sales-fonts", {
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap",
    });
    add("script", "sales-course-schema", {
      type: "application/ld+json",
      textContent: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Course",
        name: "Afinal, o que significa superar uma relação?",
        description,
        inLanguage: "pt-BR",
        url: SITE_URL,
        provider: { "@type": "Person", name: "Jorge Dias" },
        offers: { "@type": "Offer", price: "130", priceCurrency: "BRL" },
      }),
    });
    track("view_landing_page");
  }, []);
}

const button = "flex w-full items-center justify-center rounded-lg bg-primary px-5 py-4 text-base font-semibold text-primary-foreground transition-colors hover:bg-accent hover:text-primary";

function Buy({ where, label = "Quero acessar o curso" }: { where: string; label?: string }) {
  return (
    <a
      href={checkoutHref()}
      className={button}
      onClick={() => {
        track("cta_click", { where, value: 130, currency: "BRL" });
        track("begin_checkout", { placement: where, value: 130, currency: "BRL" });
      }}
    >
      {label}
    </a>
  );
}

function Section({ id, title, tone = "bg-white", children }: { id?: string; title: string; tone?: string; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-14 py-12 sm:py-16 ${tone}`}>
      <div className="container">
        <div className="max-w-3xl mx-auto">
          <h2 style={head} className="text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight text-primary text-balance mb-6">
            {title}
          </h2>
          {children}
        </div>
      </div>
    </section>
  );
}

export default function SalesLetter() {
  usePageSetup();
  const [menu, setMenu] = useState(false);

  return (
    <div style={sans} className="bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/30 bg-background/95 backdrop-blur-md">
        <nav className="container flex h-14 items-center justify-between">
          <Link href="/" style={head} className="text-base font-bold text-primary">
            Jorge Dias <span className="font-normal opacity-75">· Psicólogo</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(([name, href]) => (
              <a key={href} href={href} className="nav-link">{name}</a>
            ))}
          </div>
          <button type="button" className="md:hidden text-primary" onClick={() => setMenu(!menu)} aria-label={menu ? "Fechar menu" : "Abrir menu"} aria-expanded={menu}>
            {menu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
        {menu && (
          <div className="md:hidden container flex flex-col pb-4">
            {navLinks.map(([name, href]) => (
              <a key={href} href={href} onClick={() => setMenu(false)} className="py-3 text-lg font-semibold text-primary">{name}</a>
            ))}
          </div>
        )}
      </header>

      <main>
        <section className="bg-[#162627] text-white pt-20 pb-10 lg:pt-32 lg:pb-20">
          <div className="container grid gap-7 lg:grid-cols-2 lg:gap-14 lg:items-center">
            <div className="max-w-xl">
              <h1 style={head} className="text-[2.125rem] sm:text-5xl font-extrabold leading-[1.1] tracking-tight text-white text-balance mb-4">
                Acabou. Então por que você ainda pensa nisso?
              </h1>
              <p className="text-lg text-white/80 mb-5">Pode não ser vontade de voltar.</p>
              <a href="#aula" className="flex w-full items-center justify-center rounded-lg bg-white px-5 py-4 font-semibold text-[#162627]">
                Descobrir o que pode ser
              </a>
            </div>
            <figure className="m-0 w-full max-w-sm mx-auto -rotate-1 rounded-md bg-white p-5 font-mono text-sm text-[#162627] shadow-xl">
              <p className="border-b border-dashed border-[#162627]/40 pb-2 mb-3 font-bold">Scanner de relações</p>
              <p className="mb-1">Diagnóstico da história: complicada.</p>
              <p className="mb-1">Culpa: 43% sua, 57% da outra pessoa.</p>
              <p className="mb-3">Recomendação: bloquear às 14h37.</p>
              <figcaption className="border-t border-dashed border-[#162627]/40 pt-3 font-sans">Seria ótimo. Esse botão não existe, mas dá para começar a entender.</figcaption>
            </figure>
          </div>
        </section>

        <article id="aula" className="scroll-mt-14 bg-white py-12 sm:py-16">
          <div className="container">
            <div className="max-w-[38rem] mx-auto text-lg leading-[1.75] [&>p]:mb-5">
              <p className="text-sm font-semibold text-primary/70">Aula completa e aberta: módulo 1, aula 1</p>
              <h2 style={head} className="text-3xl font-extrabold leading-tight text-primary text-balance mb-6">Pensar na relação não significa querer voltar</h2>
              <p>Se você sabe que uma relação fazia mal, pode parecer contraditório continuar pensando nela.</p>
              <p>O cérebro gosta de conclusões rápidas: se penso, sinto falta; se sinto falta, ainda amo; se ainda amo, talvez devesse voltar.</p>
              <p className="font-bold text-primary">Mas pensamentos não são detectores de desejo.</p>
              <p>Você pode pensar em alguém porque sente saudade, raiva, curiosidade, culpa ou porque ainda tenta entender como uma pessoa carinhosa se tornou distante.</p>
              <p>A mente não revisita apenas aquilo que deseja. Também revisita aquilo que não conseguiu organizar.</p>

              <h3 style={head} className="text-xl font-bold text-primary mt-10 mb-3">A série sem final</h3>
              <p>Imagine uma série que apresenta um personagem gentil e apaixonado. Depois, sem explicação, ele começa a mentir, desaparecer e tratar suas inseguranças como exagero.</p>
              <p>No último episódio, ninguém explica a mudança. Sobem os créditos.</p>
              <blockquote className="my-8 border-l-4 border-accent pl-5 text-2xl font-semibold leading-snug text-primary">
                A cabeça vira uma sala de roteiristas trabalhando sem autorização.
              </blockquote>
              <p>Ana vive algo parecido. Abre uma conversa antiga e encontra mensagens carinhosas do começo da relação. Mais adiante, aparecem mensagens em que o parceiro dizia que ela exagerava.</p>
              <p>Ana não quer necessariamente voltar. Ela tenta entender como as duas versões cabem na mesma história.</p>

              <h3 style={head} className="text-xl font-bold text-primary mt-10 mb-3">Foi bom e fez mal</h3>
              <p>Momentos bons podem ter sido reais e, ainda assim, a relação ter se tornado ruim para você. O sofrimento posterior não transforma tudo em mentira. O carinho anterior também não apaga o dano.</p>
              <p>Quando essa pessoa aparece na sua cabeça, pergunte: o que apareceu agora, a pessoa, a falta, a ferida, a dúvida ou a história que eu queria ter vivido?</p>
              <p><strong>Pensar não é voltar.</strong> Ter perguntas abertas não obriga você a reabrir a relação. Você pode estudar uma casa depois de sair dela.</p>

              <div className="mt-10 rounded-2xl bg-[#F4F3EF] p-5 sm:p-7">
                <h3 style={head} className="text-xl font-bold text-primary mb-1">Exercício: o que voltou, a pessoa ou a história?</h3>
                <p className="text-base mb-4">Escolha um pensamento recente sobre a relação. O que você escrever não é salvo nem enviado.</p>
                {["O gatilho foi…", "A primeira coisa que senti foi…", "O que eu queria encontrar nesse pensamento era…", "Se eu pudesse pedir uma única coisa ao passado, seria…", "Talvez eu não esteja querendo voltar. Talvez eu esteja tentando…"].map((q) => (
                  <label key={q} className="block text-base font-semibold text-primary mb-3">
                    {q}
                    <textarea rows={2} className="mt-1 block w-full rounded-lg border border-border bg-white p-3 font-normal text-foreground" />
                  </label>
                ))}
              </div>
            </div>
          </div>
        </article>

        <Section title="Essa foi uma pergunta. Ficaram outras." tone="bg-[#F4F3EF]">
          <ul className="list-none pl-0 mb-6 space-y-3 text-lg">
            <li>E quando você precisa continuar falando com essa pessoa?</li>
            <li>Era amor, ou era alívio depois de dias de frieza?</li>
            <li>E se o pedido de desculpas nunca vier?</li>
          </ul>
          <a href="#curso" className={button}>Ver o que vem depois</a>
        </Section>

        <Section id="curso" title="As próximas aulas">
          <p className="text-foreground/80 mb-5">São 27 aulas em texto, contando a que você leu, e 25 exercícios. Toque em um módulo para ver as aulas.</p>
          <div className="space-y-3">
            {modules.map(([title, lessons], i) => (
              <details key={title} open={i === 1} className="rounded-xl border border-border/60 p-4">
                <summary className="cursor-pointer font-bold text-primary">
                  Módulo {i}: {title}
                </summary>
                <ol className="mt-3 pl-5 list-decimal space-y-1.5">
                  {lessons.map((lesson) => <li key={lesson}>{lesson}</li>)}
                </ol>
              </details>
            ))}
          </div>
        </Section>

        <Section id="profissional" title="Quem escreveu" tone="bg-[#F4F3EF]">
          <div className="grid gap-6 md:grid-cols-2 md:items-center">
            <img src={asset("jorge-hero-clinic.webp")} alt="Jorge Dias no consultório" loading="lazy" className="w-full aspect-[4/3] rounded-xl object-cover object-[50%_18%]" />
            <div>
              <h3 style={head} className="text-xl font-extrabold text-primary mb-1">Jorge Dias</h3>
              <p className="text-sm text-foreground/70 mb-3">Psicólogo, CRP 08/31462</p>
              <p className="mb-3">
                Reuni aqui o que mais ajuda no consultório quando alguém diz: <strong>“eu sei que me fez mal, mas não consigo parar de pensar nisso”</strong>.
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm mb-0">
                <li>Formado em Psicologia pela UEL</li>
                <li>Estudos em Personalidade, Neuropsicologia e Existencialismo</li>
                <li>Mais de 3.000 horas de atendimento clínico</li>
              </ul>
            </div>
          </div>
        </Section>

        <Section id="oferta" title="Comece a organizar essa história" tone="bg-white">
          <div className="rounded-2xl border-2 border-primary/20 p-6 sm:p-8">
            <ul className="list-disc pl-5 space-y-1 mb-5">
              <li>27 aulas em texto e 25 exercícios</li>
              <li>Leitura no celular ou no computador</li>
              <li>Pix e cartão liberam na hora</li>
              <li>7 dias de garantia pela Eduzz</li>
            </ul>
            <p style={head} className="text-4xl font-extrabold text-primary mb-1">R$ 130</p>
            <p className="text-sm text-foreground/70 mb-5">Opções de parcelamento no checkout.</p>
            <Buy where="offer" />
          </div>
        </Section>

        <Section title="E quando o que prende é a culpa?" tone="bg-[#ECEEEF]">
          <p className="text-lg leading-relaxed mb-4">Um chefe diz: “Você é como um filho para mim. Por isso, precisa estar disponível a qualquer hora”.</p>
          <p className="text-lg leading-relaxed mb-4">Que família carinhosa. Sem hora para acabar.</p>
          <p className="leading-relaxed mb-6">Numa relação funciona parecido: cada sacrifício vira argumento quando você tenta escolher outro caminho. Cuidado considera sua vontade. Controle transforma ajuda em dívida. O módulo 3 ensina a observar a diferença.</p>
          <Buy where="second_pain" />
        </Section>

        <Section title="Perguntas frequentes">
          <div className="space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="rounded-xl border border-border/60 p-4">
                <summary className="cursor-pointer font-bold text-primary">{q}</summary>
                <p className="mt-3 mb-0 text-sm leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </Section>

        <section className="bg-secondary/20 border-t border-border/30 py-6">
          <div className="container">
            <div className="max-w-3xl mx-auto flex gap-3 text-sm leading-relaxed">
              <ShieldCheck className="shrink-0 text-primary" size={20} />
              <p className="mb-0">
                <strong className="text-primary">Se existe risco, a sua segurança vem primeiro.</strong> Se há ameaça, perseguição, violência, controle financeiro, isolamento, monitoramento ou medo de retaliação, procure ajuda. Não use este curso para confrontar alguém que ameaça você. Ligue 180 · 190 em emergências · CVV 188.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="mb-0">© {new Date().getFullYear()} Jorge Dias · Psicólogo · CRP 08/31462</p>
          <div className="flex gap-6 font-semibold">
            <Link href="/politica-privacidade">Privacidade</Link>
            <Link href="/termos-uso">Termos</Link>
          </div>
        </div>
      </footer>

    </div>
  );
}
