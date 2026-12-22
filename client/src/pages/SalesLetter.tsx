import { useEffect, useState, type ReactNode } from "react";
import { Link } from "wouter";

/* ------------------------------------------------------------------ */
/* CONFIGURAÇÃO                                                        */
/* ------------------------------------------------------------------ */
const CHECKOUT_URL = ""; // URL do checkout da Eduzz
const VIDEO_EMBED_URL = ""; // Vídeo opcional da campanha
const GTM_ID = ""; // Ex.: GTM-XXXXXXX
const GOOGLE_ADS_ID = ""; // Ex.: AW-XXXXXXXXXX
const SITE_URL =
  "https://www.psicoterapeutajorgedias.online/superar-uma-relacao";

const base = (import.meta as any).env?.BASE_URL ?? "/";
const asset = (file: string) => `${base}${file}`;

const INK = "text-[#242321]";
const HEAD = { fontFamily: '"Bricolage Grotesque", system-ui, sans-serif' };
const BODY = { fontFamily: '"Source Serif 4", Georgia, serif' };

/* ------------------------------------------------------------------ */
/* CONTEÚDO DO PRODUTO                                                 */
/* ------------------------------------------------------------------ */
const facts = [
  "27 aulas em texto",
  "cerca de 6 horas",
  "mais de 20 exercícios",
  "acesso pela AlpaClass",
];

const modules: [string, string, string[]][] = [
  [
    "Comece aqui",
    "2 aulas · 15 min",
    [
      "Como usar o curso com segurança e o que ele não é",
      "Quando a reflexão deve esperar e quem procurar",
    ],
  ],
  [
    "Sei que essa relação me faz mal. Por que ainda penso nela?",
    "4 aulas · 36 min",
    [
      "Pensar na relação não é o mesmo que querer voltar",
      "Contato necessário não é intimidade",
      "A Roda da Saudade: de que exatamente você sente falta",
      "Rótulos como “narcisista”: quando ajudam e quando prendem",
    ],
  ],
  [
    "Quando o outro ocupa um lugar grande demais",
    "4 aulas · 44 min",
    [
      "Quando a interpretação do outro toma o lugar da sua",
      "Quando a relação vira medida do seu valor",
      "O que você esperava que a relação resolvesse",
      "Como recuperar uma referência própria",
    ],
  ],
  [
    "Quando a relação fica difícil de compreender",
    "5 aulas · 2 h",
    [
      "Carinho que vai e volta",
      "Quando o alívio parece amor",
      "Discordar não é invalidar",
      "Sacrifícios, cobranças e limites",
      "Um mapa para observar sem diagnosticar ninguém",
    ],
  ],
  [
    "Quando uma explicação ajuda e quando começa a limitar",
    "4 aulas · 40 min",
    [
      "Reconhecer o dano sem exigir perfeição de você",
      "Lembranças boas e responsabilidades diferentes",
      "Rótulos, comportamentos e limites do diagnóstico",
      "Segurança e próximos passos",
    ],
  ],
  [
    "O que ainda falta entrar nessa história",
    "4 aulas · 45 min",
    [
      "Compreender sem justificar",
      "O que você esperava encontrar",
      "Observar seus comportamentos sem se condenar",
      "O que é responsabilidade sua hoje",
    ],
  ],
  [
    "Encerrar não é descobrir tudo sobre o outro",
    "4 aulas · 54 min",
    [
      "O fim não depende de uma confissão",
      "Elaborar é diferente de ruminar",
      "Construir a sua própria régua",
      "O que fica, o que termina e o que começa",
    ],
  ],
];

const forWho = [
  "Terminou a relação, mas ela continua acontecendo na sua cabeça.",
  "Ainda está na relação e quer entender o que está vivendo.",
  "Mantém contato por causa de filhos, família ou trabalho.",
  "Sente culpa por ter ficado, voltado ou reagido mal.",
  "Percebeu que deixou de confiar na própria percepção.",
];

const faqs = [
  [
    "Isso substitui terapia?",
    "Não. É um curso de psicoeducação. Algumas perguntas rendem mais dentro de um processo terapêutico, e o material indica seus próprios limites.",
  ],
  [
    "Serve se eu ainda estou na relação?",
    "Pode servir, desde que não haja ameaça, violência, perseguição ou medo de retaliação. Se houver risco, a prioridade é a sua segurança e a busca de apoio adequado.",
  ],
  [
    "Fui eu quem terminou. Serve?",
    "Serve. Quem termina também pode carregar culpa, dúvida e a relação na cabeça — às vezes justamente por ter tomado a decisão.",
  ],
  [
    "É um teste para saber se meu ex é narcisista?",
    "Não. O curso não diagnostica ninguém. Ele ensina a observar comportamentos, efeitos e padrões, o que costuma ser mais útil do que procurar um rótulo.",
  ],
  [
    "Quanto tempo leva?",
    "São 27 aulas, de 5 a 30 minutos, com cerca de 6 horas somando leitura e exercícios. Você pode fazer aos poucos, no seu ritmo.",
  ],
  [
    "Como recebo o acesso?",
    "Depois da confirmação do pagamento, você recebe as orientações para acessar a área de membros da AlpaClass pelo celular ou computador. O prazo pode variar conforme o meio de pagamento.",
  ],
  [
    "E se eu não gostar?",
    "Você tem 7 dias para conhecer o material. Se ele não for adequado para você, solicite o reembolso pelos canais e dentro das condições informadas pela Eduzz.",
  ],
  [
    "Pode mexer com emoções difíceis?",
    "Pode. Vá no seu ritmo, pare quando precisar e procure um profissional de confiança se o conteúdo desorganizar você.",
  ],
];

/* ------------------------------------------------------------------ */
/* METADADOS, SCHEMA E RASTREAMENTO                                    */
/* ------------------------------------------------------------------ */
function track(event: string, params: Record<string, unknown> = {}) {
  const w = window as any;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}

function addScript(src: string, id?: string) {
  if (id && document.getElementById(id)) return;
  const script = document.createElement("script");
  if (id) script.id = id;
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function setMeta(name: string, content: string) {
  let meta = document.querySelector(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("name", name);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}

function setPropertyMeta(property: string, content: string) {
  let meta = document.querySelector(`meta[property="${property}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("property", property);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}

function addJsonLd(id: string, data: Record<string, unknown>) {
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement("script");
    script.id = id;
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

function useSetup() {
  useEffect(() => {
    document.documentElement.lang = "pt-BR";
    document.title =
      "Afinal, o que significa “superar” uma relação? | Curso com Jorge Dias";
    setMeta(
      "description",
      "Um curso psicoeducativo para entender por que uma relação continua ocupando espaço na sua cabeça e começar a elaborar essa história no seu ritmo."
    );
    setMeta("robots", "index, follow");

    let canonical = document.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = SITE_URL;

    setPropertyMeta(
      "og:title",
      "Não conseguir esquecer não significa que você quer voltar"
    );
    setPropertyMeta(
      "og:description",
      "Um curso psicoeducativo para entender o que ainda mantém uma relação ativa dentro da sua cabeça."
    );
    setPropertyMeta("og:type", "website");
    setPropertyMeta("og:url", SITE_URL);
    setPropertyMeta("og:image", `${base}jorge-banner-frontal.webp`);
    setMeta("twitter:card", "summary_large_image");

    [
      ["preconnect-google-fonts", "https://fonts.googleapis.com"],
      ["preconnect-google-fonts-static", "https://fonts.gstatic.com"],
    ].forEach(([id, href]) => {
      if (!document.getElementById(id)) {
        const link = document.createElement("link");
        link.id = id;
        link.rel = "preconnect";
        link.href = href;
        if (href.includes("gstatic")) link.crossOrigin = "anonymous";
        document.head.appendChild(link);
      }
    });

    if (!document.getElementById("sales-letter-fonts")) {
      const font = document.createElement("link");
      font.id = "sales-letter-fonts";
      font.rel = "stylesheet";
      font.href =
        "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap";
      document.head.appendChild(font);
    }

    addJsonLd("sales-letter-course-schema", {
      "@context": "https://schema.org",
      "@type": "Course",
      name: "Afinal, o que significa “superar” uma relação?",
      description:
        "Curso psicoeducativo com 27 aulas e exercícios para compreender relações difíceis, ruminação, culpa, limites e elaboração.",
      provider: { "@type": "Person", name: "Jorge Dias" },
      inLanguage: "pt-BR",
      url: SITE_URL,
      offers: {
        "@type": "Offer",
        price: "130",
        priceCurrency: "BRL",
        availability: "https://schema.org/InStock",
      },
    });
    addJsonLd("sales-letter-faq-schema", {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });

    const w = window as any;
    w.dataLayer = w.dataLayer || [];
    if (GTM_ID) {
      w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      addScript(
        `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`,
        "google-tag-manager"
      );
    } else if (GOOGLE_ADS_ID) {
      addScript(
        `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`,
        "google-ads-script"
      );
      w.gtag = function () {
        w.dataLayer.push(arguments);
      };
      w.gtag("js", new Date());
      w.gtag("config", GOOGLE_ADS_ID);
    }
    track("view_landing_page");
  }, []);
}

/* ------------------------------------------------------------------ */
/* COMPONENTES                                                         */
/* ------------------------------------------------------------------ */
function Cta({
  where,
  label = "Quero acessar o curso",
  className = "",
}: {
  where: string;
  label?: string;
  className?: string;
}) {
  const cls = `inline-flex w-full items-center justify-center rounded-lg px-7 py-4 text-center text-base font-bold leading-tight transition focus:outline-none focus-visible:ring-4 focus-visible:ring-[#e9c46a] sm:w-auto ${className}`;
  if (!CHECKOUT_URL) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        title="O checkout ainda está sendo configurado"
        style={HEAD}
        className={`${cls} cursor-not-allowed bg-[#242321]/15 text-[#242321]/55`}
      >
        Checkout em configuração
      </button>
    );
  }
  return (
    <a
      href={CHECKOUT_URL}
      style={HEAD}
      aria-label={`${label} — curso por R$ 130`}
      onClick={() => {
        track("cta_click", { where, value: 130, currency: "BRL" });
        track("begin_checkout", {
          placement: where,
          value: 130,
          currency: "BRL",
        });
      }}
      className={`${cls} bg-[#9b3d3d] text-white shadow-[0_4px_0_#682929] hover:translate-y-[2px] hover:shadow-[0_2px_0_#682929]`}
    >
      {label}
    </a>
  );
}

function TrustNote() {
  return (
    <p className="mt-3 text-sm leading-[1.5] text-[#242321]/65">
      Acesso após confirmação do pagamento · garantia de 7 dias · pagamento
      seguro pela Eduzz
    </p>
  );
}

function Section({
  children,
  tone = "paper",
  id,
  className = "",
}: {
  children: ReactNode;
  tone?: "paper" | "white" | "dark" | "sand";
  id?: string;
  className?: string;
}) {
  const bg =
    tone === "dark"
      ? "bg-[#242321] text-[#fffaf2]"
      : tone === "white"
        ? "bg-white"
        : tone === "sand"
          ? "bg-[#f1e6d3]"
          : "bg-[#fffaf2]";
  return (
    <section id={id} className={`${bg} px-5 py-16 md:py-24 ${className}`}>
      <div className="mx-auto max-w-[980px]">{children}</div>
    </section>
  );
}

function H2({
  children,
  light = false,
  eyebrow,
}: {
  children: ReactNode;
  light?: boolean;
  eyebrow?: string;
}) {
  return (
    <>
      {eyebrow && (
        <p
          style={HEAD}
          className={`mb-3 text-xs font-extrabold uppercase tracking-[0.16em] ${light ? "text-[#e9c46a]" : "text-[#9b3d3d]"}`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        style={HEAD}
        className={`mb-7 mt-0 max-w-[780px] text-[2rem] font-extrabold leading-[1.05] tracking-tight md:text-[3.25rem] ${light ? "text-white" : INK}`}
      >
        {children}
      </h2>
    </>
  );
}

function P({
  children,
  light = false,
  className = "",
}: {
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <p
      className={`mb-5 max-w-[720px] text-[1.08rem] leading-[1.7] md:text-[1.18rem] ${light ? "text-[#fffaf2]/90" : "text-[#242321]/90"} ${className}`}
    >
      {children}
    </p>
  );
}

function Mark({ children }: { children: ReactNode }) {
  return (
    <mark className="bg-[linear-gradient(transparent_58%,#e9c46a_58%)] px-0.5 text-inherit">
      {children}
    </mark>
  );
}

function CheckList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mb-7 space-y-3 pl-0">
      {items.map((item, index) => (
        <li
          key={index}
          className="flex list-none gap-3 text-[1.04rem] leading-[1.55] md:text-[1.1rem]"
        >
          <span
            aria-hidden
            className="mt-0.5 shrink-0 font-bold text-[#9b3d3d]"
          >
            ✓
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* PÁGINA                                                              */
/* ------------------------------------------------------------------ */
export default function SalesLetter() {
  useSetup();
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBar(window.scrollY > 760);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      style={BODY}
      className={`min-h-screen bg-[#fffaf2] pb-20 ${INK} selection:bg-[#e9c46a]`}
    >
      {/* BARRA DE CONTEXTO */}
      <header className="border-b border-[#242321]/10 bg-[#fffaf2] px-5 py-4">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-5">
          <p
            style={HEAD}
            className="mb-0 text-sm font-extrabold tracking-tight"
          >
            Afinal, o que significa “superar” uma relação?
          </p>
          <a
            href="#amostra"
            className="hidden text-sm font-bold text-[#9b3d3d] underline decoration-[#e9c46a] decoration-2 underline-offset-4 md:inline"
          >
            Leia um trecho do curso
          </a>
        </div>
      </header>

      <main>
        {/* HERO: A PROMESSA VEM ANTES DA FOTO */}
        <section className="overflow-hidden border-b border-[#242321]/10 bg-[#fffaf2] px-5 pb-16 pt-12 md:pb-24 md:pt-20">
          <div className="mx-auto grid max-w-[1180px] items-center gap-12 md:grid-cols-[1.12fr_0.88fr] md:gap-16">
            <div>
              <p
                style={HEAD}
                className="mb-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#9b3d3d] md:text-sm"
              >
                Para quem terminou — mas a cabeça abriu uma investigação
              </p>
              <h1
                style={HEAD}
                className="mb-6 mt-0 max-w-[720px] text-[2.7rem] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#242321] md:text-[5rem]"
              >
                Não conseguir esquecer não significa que você quer voltar.
              </h1>
              <p className="mb-7 max-w-[680px] text-[1.22rem] leading-[1.55] text-[#242321]/80 md:text-[1.42rem]">
                Talvez você só esteja tentando entender uma história que
                terminou por fora, mas ainda está aberta por dentro.
              </p>
              <div className="mb-8 max-w-[680px] rounded-r-xl border-l-4 border-[#e9c46a] bg-[#f1e6d3]/65 px-5 py-4">
                <p className="mb-0 text-[1.03rem] leading-[1.6] text-[#242321]/85 md:text-[1.1rem]">
                  Em{" "}
                  <strong>
                    Afinal, o que significa “superar” uma relação?
                  </strong>
                  , você vai investigar o que ainda mantém essa relação ativa na
                  sua cabeça — sem depender de uma explicação da outra pessoa e
                  sem transformar o curso em terapia.
                </p>
              </div>
              <div className="mb-7 flex flex-wrap gap-2">
                {facts.map(fact => (
                  <span
                    key={fact}
                    className="rounded-full border border-[#242321]/20 bg-white px-3 py-1.5 text-sm font-semibold"
                  >
                    {fact}
                  </span>
                ))}
              </div>
              <div className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <strong style={HEAD} className="text-2xl font-extrabold">
                  R$ 130
                </strong>
                <span className="text-sm text-[#242321]/65">
                  à vista ou parcelado no checkout da Eduzz
                </span>
              </div>
              <Cta where="hero" label="Quero entender o que ainda me prende" />
              <TrustNote />
            </div>

            <figure className="order-last m-0 md:order-last">
              <picture>
                <source
                  media="(max-width: 767px)"
                  srcSet={asset("jorge-banner-frontal-mobile.webp")}
                />
                <img
                  src={asset("jorge-banner-frontal.webp")}
                  alt="Jorge Dias, psicólogo e autor do curso"
                  width={1800}
                  height={1012}
                  fetchPriority="high"
                  decoding="async"
                  className="h-[330px] w-full rounded-2xl object-cover object-[52%_25%] shadow-[12px_12px_0_#e9c46a] md:h-[520px]"
                />
              </picture>
              <figcaption className="mt-4 flex items-start gap-3 text-sm leading-[1.45] text-[#242321]/65">
                <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[#9b3d3d]" />
                <span>
                  <strong className="text-[#242321]">Jorge Dias</strong> ·
                  psicólogo (CRP 08/31462), com mais de 4.000 atendimentos.
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* IDENTIFICAÇÃO */}
        <Section tone="white">
          <H2 eyebrow="Talvez você reconheça esta cena">
            Você não quer necessariamente a pessoa de volta. Talvez queira uma
            resposta.
          </H2>
          <div className="grid gap-3 md:grid-cols-2">
            {[
              "Você abre uma conversa antiga “só para ver uma coisa”.",
              "Sente raiva de manhã e saudade à noite — às vezes as duas juntas.",
              "Repassa a última discussão como se, desta vez, fosse encontrar a fala perfeita.",
              "Não sabe se sente falta da pessoa, da rotina, do futuro ou de quem você era.",
              "Foi você quem terminou, mas a culpa não terminou junto.",
              "Ainda existe contato por causa de filhos, trabalho ou família.",
            ].map(item => (
              <div
                key={item}
                className="rounded-lg border border-[#242321]/12 bg-[#fffaf2] p-4 text-[1.04rem] leading-[1.5]"
              >
                {item}
              </div>
            ))}
          </div>
          <P className="mt-8">
            Aí alguém diz, com a melhor das intenções:{" "}
            <em>“você precisa superar”.</em> Como se superar fosse apertar um
            botão. Como se a cabeça tivesse a função{" "}
            <strong>“excluir contato”</strong>. Não tem.
          </P>
          <P>
            Isso não significa que há algo errado com você. Pode significar
            apenas que existe uma pergunta importante ainda tentando ser
            respondida.
          </P>
        </Section>

        {/* MECANISMO ÚNICO */}
        <Section tone="paper">
          <H2 eyebrow="O mecanismo por trás da ruminação">
            Você pode não estar preso à pessoa. Pode estar preso à pergunta.
          </H2>
          <div className="mb-8 max-w-[720px] overflow-hidden rounded-xl border border-[#242321]/15 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-[#242321]/10 bg-[#242321] px-5 py-4 text-white">
              <span className="h-3 w-3 rounded-full bg-[#e9c46a]" aria-hidden />
              <span className="h-3 w-3 rounded-full bg-[#c86b55]" aria-hidden />
              <span className="h-3 w-3 rounded-full bg-[#8aa48a]" aria-hidden />
              <span className="ml-2 truncate text-sm text-white/75">
                o_que_aconteceu_de_verdade — ainda aberto
              </span>
            </div>
            <div className="space-y-3 p-5 text-[1.05rem] leading-[1.55] md:p-7 md:text-[1.15rem]">
              <p className="mb-0">Qual das duas versões era a verdadeira?</p>
              <p className="mb-0">Eu exagerei?</p>
              <p className="mb-0">
                Por que os momentos bons pareciam tão reais?
              </p>
              <p className="mb-0">Por que eu fiquei?</p>
              <p className="mb-0">
                Será que essa pessoa algum dia vai reconhecer o que fez?
              </p>
            </div>
          </div>
          <P>
            Ninguém esquece aquilo que ainda está investigando. Por isso, dizer
            apenas <em>“corta o contato e segue em frente”</em> pode não
            responder ao que a sua cabeça está tentando organizar.
          </P>
          <P>
            O curso não ensina a apagar ninguém. Ele ensina a investigar direito
            o que está dentro dessa aba — e o que fazer com isso.
          </P>
        </Section>

        {/* CONTRASTE */}
        <Section tone="dark">
          <H2 light eyebrow="O curso não manda você esquecer">
            Ele troca conselhos genéricos por perguntas melhores.
          </H2>
          <div className="grid gap-3 md:grid-cols-2">
            {[
              [
                "“Você precisa esquecer.”",
                "Diferenciar lembrar, elaborar e ruminar.",
              ],
              [
                "“Corta o contato e segue.”",
                "Entender o que o contato ainda representa — quando ele é necessário ou inevitável.",
              ],
              [
                "“Seu ex é narcisista.”",
                "Observar comportamentos e efeitos sem transformar um rótulo em explicação total.",
              ],
              [
                "“A culpa foi toda sua.”",
                "Separar responsabilidade, culpa e contexto sem criar uma nova versão simplista da história.",
              ],
            ].map(([common, course]) => (
              <div
                key={common}
                className="rounded-xl border border-white/15 bg-white/[0.06] p-5"
              >
                <p className="mb-3 text-sm font-semibold text-white/55">
                  Conselho comum
                </p>
                <p style={HEAD} className="mb-5 text-xl font-bold text-white">
                  {common}
                </p>
                <div className="border-t border-[#e9c46a]/50 pt-4">
                  <p className="mb-2 text-sm font-semibold text-[#e9c46a]">
                    O percurso do curso
                  </p>
                  <p className="mb-0 text-[1.02rem] leading-[1.55] text-white/85">
                    {course}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* TRÊS MOVIMENTOS */}
        <Section tone="white" id="curso">
          <H2 eyebrow="O que você vai fazer no curso">
            Três movimentos para tirar a história do modo confusão.
          </H2>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              [
                "01",
                "Compreender",
                "Por que a relação continua ocupando espaço? O que você ainda está tentando descobrir?",
              ],
              [
                "02",
                "Separar",
                "Saudade de pessoa, rotina, futuro ou de quem você era? Culpa, responsabilidade, conflito ou risco?",
              ],
              [
                "03",
                "Elaborar",
                "Reconhecer o que aconteceu, construir uma referência própria e encerrar sem depender de uma confissão.",
              ],
            ].map(([number, title, text]) => (
              <article
                key={number}
                className="rounded-xl border border-[#242321]/12 bg-[#fffaf2] p-5 md:p-6"
              >
                <span
                  style={HEAD}
                  className="text-4xl font-extrabold text-[#9b3d3d]/35"
                >
                  {number}
                </span>
                <h3 style={HEAD} className="mb-3 mt-3 text-2xl font-extrabold">
                  {title}
                </h3>
                <p className="mb-0 text-[1.02rem] leading-[1.6] text-[#242321]/78">
                  {text}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Cta where="metodo" label="Quero fazer esse percurso" />
            <span className="text-sm text-[#242321]/60">
              Sem precisar resolver tudo de uma vez.
            </span>
          </div>
        </Section>

        {/* AMOSTRA COM O GANCHO MAIS FORTE */}
        <Section tone="sand" id="amostra">
          <H2 eyebrow="Leia um trecho antes de decidir">
            Não conseguir esquecer não é o mesmo que querer retomar.
          </H2>
          <div className="max-w-[780px] rounded-xl border border-[#242321]/15 bg-white p-6 shadow-[8px_8px_0_#d8c4a5] md:p-9">
            <p className="mb-5 text-[1.12rem] leading-[1.7] md:text-[1.22rem]">
              Conselhos como “corte o contato”, “ocupe a cabeça” ou “siga em
              frente” podem ajudar em algumas situações. Mas talvez não
              respondam às dúvidas que continuam abertas:
            </p>
            <p
              style={HEAD}
              className="mb-7 text-[1.35rem] font-extrabold leading-[1.25] text-[#9b3d3d] md:text-[1.8rem]"
            >
              Por que a pessoa mudou? Por que os momentos bons pareciam tão
              verdadeiros? Por que você ficou? Por que ainda sente falta?
            </p>
            <div className="rounded-lg bg-[#f1e6d3] p-5 md:p-6">
              <p style={HEAD} className="mb-3 font-extrabold">
                Uma pergunta para levar com você
              </p>
              <p className="mb-0 text-[1.08rem] leading-[1.6]">
                <em>
                  Quero essa pessoa de volta ou quero compreender o que
                  aconteceu?
                </em>
              </p>
            </div>
            <p className="mb-0 mt-6 text-sm leading-[1.55] text-[#242321]/65">
              É assim que o curso trabalha: conceitos claros, cenas
              reconhecíveis e exercícios que você pode fazer no seu ritmo — sem
              cobrar uma conclusão instantânea.
            </p>
          </div>
          <div className="mt-8">
            <Cta where="amostra" label="Quero acessar o curso completo" />
            <TrustNote />
          </div>
        </Section>

        {/* CURSO POR DENTRO */}
        <Section>
          <H2 eyebrow="O curso por dentro">
            A pergunta vai mudando de lugar, aula por aula.
          </H2>
          <P>
            Cada aula explica um conceito, mostra uma cena do cotidiano, propõe
            um exercício curto e deixa uma ficha para você preencher. Você não
            precisa assistir tudo de uma vez nem começar sabendo exatamente o
            que procura.
          </P>
          <div className="mb-8 grid gap-3 md:grid-cols-2">
            {modules.map(([title, meta, items], index) => (
              <details
                key={title}
                open={index === 1}
                className="group rounded-xl border border-[#242321]/15 bg-white p-5"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                  <span>
                    <span
                      style={HEAD}
                      className="mb-1 block text-xs font-extrabold uppercase tracking-[0.12em] text-[#9b3d3d]"
                    >
                      Módulo {index + 1} · {meta}
                    </span>
                    <span
                      style={HEAD}
                      className="block text-[1.05rem] font-extrabold leading-[1.25]"
                    >
                      {title}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="text-2xl font-light text-[#9b3d3d] transition-transform group-open:rotate-45 motion-reduce:transition-none"
                  >
                    +
                  </span>
                </summary>
                <ul className="mb-0 mt-4 space-y-2 border-t border-[#242321]/10 pt-4 pl-0 text-[0.98rem] leading-[1.5] text-[#242321]/78">
                  {items.map(item => (
                    <li key={item} className="flex list-none gap-2">
                      <span aria-hidden className="font-bold text-[#9b3d3d]">
                        ›
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
          <Cta where="modulos" label="Quero conhecer as 27 aulas" />
          <TrustNote />
        </Section>

        {/* AUTOR E LIMITES */}
        <Section tone="white">
          <div className="grid items-center gap-9 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
            <figure className="m-0">
              <img
                src={asset("ImagemJorge2-profissional.webp")}
                alt="Jorge Dias, psicólogo, no consultório"
                width={1100}
                height={1650}
                loading="lazy"
                decoding="async"
                className="h-[390px] w-full rounded-xl object-cover object-[72%_70%] shadow-[10px_10px_0_#f1e6d3] md:h-[500px]"
              />
              <figcaption className="mt-3 text-sm text-[#242321]/60">
                Jorge Dias · Psicólogo · CRP 08/31462
              </figcaption>
            </figure>
            <div>
              <H2 eyebrow="Quem criou este curso">
                Uma pergunta que aparece quase toda semana no consultório.
              </H2>
              <P>
                Eu sou Jorge Dias, psicólogo formado pela UEL, com pós-graduação
                em Neuropsicologia, Existencialismo fenomenológico e Transtornos
                de personalidade. Atendo desde 2022, com foco em relações
                difíceis, padrões de controle e sofrimento relacional.
              </P>
              <P>
                Muitas pessoas chegam dizendo:{" "}
                <em>
                  “eu sei que me fez mal. Então por que não consigo parar de
                  pensar?”
                </em>{" "}
                Criei este curso para organizar essa pergunta com calma, clareza
                e responsabilidade.
              </P>
              <div className="rounded-lg border-l-4 border-[#9b3d3d] bg-[#fffaf2] px-5 py-4">
                <p className="mb-0 text-[1.03rem] leading-[1.6]">
                  Este é um curso psicoeducativo. Não é terapia, não diagnostica
                  ninguém e não promete uma transformação instantânea.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* PARA QUEM É */}
        <Section tone="paper">
          <H2 eyebrow="Antes de comprar">
            Este curso pode fazer sentido para você se...
          </H2>
          <CheckList items={forWho} />
          <P className="mt-8 text-[1rem] text-[#242321]/70">
            Ele não é para quem está em crise aguda, sofrendo ameaça ou
            violência. Nesses casos, a sua segurança vem antes de compreender a
            história inteira. Não use este material para confrontar alguém que
            ameaça você.
          </P>
        </Section>

        {/* OFERTA */}
        <Section tone="dark" id="oferta">
          <div className="mx-auto max-w-[820px]">
            <H2 light eyebrow="O investimento">
              Um percurso inteiro para fazer no seu ritmo.
            </H2>
            <P light>
              Você recebe um curso estruturado para voltar às aulas quando
              quiser, pausar quando precisar e retomar a pergunta de onde parou.
            </P>
            <div className="grid gap-8 md:grid-cols-[1fr_0.82fr] md:items-start">
              <div>
                <CheckList
                  items={[
                    "7 módulos e 27 aulas em texto",
                    "Cerca de 6 horas de conteúdo",
                    "Mais de 20 fichas, quadros e exercícios",
                    "Mapa para observar conflito, controle e risco",
                    "Acesso pela AlpaClass após confirmação do pagamento",
                    "Garantia de 7 dias pela Eduzz",
                  ]}
                />
              </div>
              <div className="rounded-xl bg-[#fffaf2] p-6 text-[#242321] shadow-[8px_8px_0_#e9c46a] md:p-8">
                <p
                  style={HEAD}
                  className="mb-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#9b3d3d]"
                >
                  Curso completo
                </p>
                <p
                  style={HEAD}
                  className="mb-1 text-6xl font-extrabold tracking-tight"
                >
                  R$ 130
                </p>
                <p className="mb-6 text-sm leading-[1.5] text-[#242321]/65">
                  à vista ou parcelado, conforme as condições do checkout da
                  Eduzz
                </p>
                <Cta
                  where="oferta"
                  label="Quero começar minha elaboração"
                  className="sm:w-full"
                />
                <TrustNote />
              </div>
            </div>
            <div className="mt-9 border-t border-white/15 pt-6">
              <p style={HEAD} className="mb-2 font-extrabold text-[#e9c46a]">
                Garantia de 7 dias
              </p>
              <p className="mb-0 max-w-[720px] text-[0.98rem] leading-[1.6] text-white/75">
                Você tem 7 dias para conhecer o material. Se ele não for
                adequado para você, solicite o reembolso pelos canais e dentro
                das condições informadas pela Eduzz.
              </p>
            </div>
          </div>
        </Section>

        {/* FAQ */}
        <Section tone="white">
          <H2 eyebrow="Ainda ficou uma dúvida?">
            <>Perguntas que costumam aparecer antes da decisão.</>
          </H2>
          <div className="grid gap-3 md:grid-cols-2">
            {faqs.map(([question, answer]) => (
              <details
                key={question}
                className="group rounded-lg border border-[#242321]/15 bg-[#fffaf2] p-5"
              >
                <summary
                  style={HEAD}
                  className="flex cursor-pointer list-none items-start justify-between gap-4 text-[1.02rem] font-extrabold leading-[1.3]"
                >
                  {question}
                  <span
                    aria-hidden
                    className="text-2xl font-light text-[#9b3d3d] transition-transform group-open:rotate-45 motion-reduce:transition-none"
                  >
                    +
                  </span>
                </summary>
                <p className="mb-0 mt-4 border-t border-[#242321]/10 pt-4 text-[0.98rem] leading-[1.6] text-[#242321]/75">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </Section>

        {/* FECHAMENTO */}
        <Section tone="sand" className="text-center">
          <div className="mx-auto max-w-[760px]">
            <H2>Talvez superar não seja apagar uma pessoa da memória.</H2>
            <P className="mx-auto">
              Talvez seja conseguir lembrar sem se abandonar no caminho. E
              começar por entender o que, exatamente, ainda está pedindo a sua
              atenção.
            </P>
            <Cta where="fechamento" label="Quero começar esse percurso" />
            <TrustNote />
          </div>
        </Section>

        {/* SEGURANÇA */}
        <section className="bg-[#ead6c8] px-5 py-10">
          <div className="mx-auto max-w-[900px]">
            <p
              style={HEAD}
              className="mb-3 text-lg font-extrabold text-[#242321]"
            >
              Se existe risco, a sua segurança vem primeiro
            </p>
            <p className="mb-3 max-w-[820px] text-[0.98rem] leading-[1.65] text-[#242321]/80">
              Se há ameaça, perseguição, violência, controle financeiro,
              isolamento, monitoramento ou medo de retaliação, você não precisa
              compreender a relação inteira antes de pedir ajuda. Não use este
              curso para confrontar alguém que ameaça você.
            </p>
            <p className="mb-0 text-[0.98rem] leading-[1.65] text-[#242321]/80">
              <strong>Ligue 180</strong> (violência contra a mulher) ·{" "}
              <strong>190</strong> (emergência) · <strong>CVV 188</strong>{" "}
              (apoio emocional, 24h).
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-[#fffaf2] px-5 py-8 text-center text-xs leading-[1.6] text-[#242321]/60">
        <p className="mb-1 font-bold text-[#242321]">
          Jorge Dias · Psicólogo · CRP 08/31462
        </p>
        <p className="mb-3">
          Material psicoeducativo. Não substitui psicoterapia, avaliação
          psicológica ou atendimento em situações de risco.
        </p>
        <p className="mb-0 space-x-4">
          <Link href="/politica-privacidade">Privacidade</Link>
          <Link href="/termos-uso">Termos</Link>
        </p>
      </footer>

      {/* BARRA FIXA: só fica visível depois da primeira dobra */}
      <div
        className={`fixed inset-x-0 bottom-0 z-50 border-t border-[#242321]/15 bg-[#fffaf2]/95 px-4 py-3 backdrop-blur transition-transform duration-300 motion-reduce:transition-none md:hidden ${showBar ? "translate-y-0" : "translate-y-full"}`}
      >
        <div className="flex items-center gap-3">
          <div className="shrink-0">
            <p style={HEAD} className="mb-0 text-lg font-extrabold">
              R$ 130
            </p>
            <p className="mb-0 text-[0.65rem] leading-none text-[#242321]/60">
              7 dias de garantia
            </p>
          </div>
          <Cta
            where="barra_fixa"
            label="Ver o curso"
            className="!py-3 !text-sm"
          />
        </div>
      </div>
    </div>
  );
}
