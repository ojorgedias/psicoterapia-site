import { useEffect, useState } from "react";
import { Link } from "wouter";

const CHECKOUT_URL = "https://chk.eduzz.com/R9JXK52P0X";
const VIDEO_EMBED_URL = "";
const GTM_ID = "";
const GOOGLE_ADS_ID = "";
const SITE_URL =
  "https://www.psicologojorgedias.online/superar-uma-relacao";
const base = (import.meta as any).env?.BASE_URL ?? "/";
const asset = (file: string) => `${base}${file}`;
const display = {
  fontFamily: '"League Spartan", Inter, system-ui, sans-serif',
};

const identificationCards = [
  {
    tag: "01 · Revisitação",
    title: "A checagem “inofensiva”",
    text: "Você abre a conversa antiga “só para checar uma data” e sai de lá com o humor da semana estragado.",
  },
  {
    tag: "02 · Ruminação",
    title: "O tribunal das 2h da manhã",
    text: "Seu cérebro abre uma audiência de madrugada para julgar uma discussão de quatro meses atrás.",
  },
  {
    tag: "03 · Montanha-russa",
    title: "Tudo ao mesmo tempo",
    text: "Você oscila entre raiva, saudade e culpa no intervalo de um único café.",
  },
  {
    tag: "04 · Memória seletiva",
    title: "O trailer editado",
    text: "Sua mente corta os 80% de estresse e passa um looping só com os melhores momentos.",
  },
  {
    tag: "05 · Culpa",
    title: "Saiu da relação, mas não da culpa",
    text: "Foi você quem terminou, mas a sensação de ter falhado continuou morando no apartamento.",
  },
  {
    tag: "06 · Vínculo prático",
    title: "Quando não dá para sumir",
    text: "Ainda precisa manter contato por filhos, trabalho ou família, e cada mensagem te esgota.",
  },
];

const modules = [
  {
    number: "00",
    title: "Comece aqui",
    subtitle: "Proposta, limites do curso e segurança antes de refletir.",
    lessons: [
      "Aula 1: Como usar este curso",
      "Aula 2: Quando a reflexão deve esperar",
    ],
  },
  {
    number: "01",
    title: "Sei que essa relação me faz mal. Por que ainda penso nela?",
    subtitle:
      "Pensar não é querer voltar, e contato necessário não é intimidade.",
    lessons: [
      "Aula 1: Pensar na relação não significa querer voltar",
      "Aula 2: Quando ainda existe contato",
      "Aula 3: Do que exatamente você sente falta?",
      "Aula 4: Quando uma explicação ajuda e quando começa a limitar",
    ],
  },
  {
    number: "02",
    title: "Quando o outro ocupa um lugar grande demais",
    subtitle:
      "Quando a interpretação do outro vira medida do seu próprio valor.",
    lessons: [
      "Aula 1: Quando a interpretação do outro ocupa o seu lugar",
      "Aula 2: Quando a relação vira medida de valor",
      "Aula 3: O que você esperava que a relação resolvesse?",
      "Aula 4: Recuperar uma referência própria",
    ],
  },
  {
    number: "03",
    title: "Quando a relação fica difícil de compreender",
    subtitle:
      "Proximidade e distância, alívio, invalidação, limites e controle.",
    lessons: [
      "Aula 1: Quando a proximidade dá lugar à distância",
      "Aula 2: Quando o alívio parece amor",
      "Aula 3: Discordar não é o mesmo que invalidar",
      "Aula 4: Limites, sacrifícios e autonomia",
      "Aula 5: Um mapa para observar sem diagnosticar",
    ],
  },
  {
    number: "04",
    title: "Compreender sem justificar",
    subtitle:
      "Reconhecer o dano sem exigir perfeição nem depender de rótulos.",
    lessons: [
      "Aula 1: Reconhecer o dano sem exigir perfeição",
      "Aula 2: Lembranças boas e responsabilidades diferentes",
      "Aula 3: Rótulos, comportamentos e limites do diagnóstico",
      "Aula 4: Segurança, reflexão e próximos passos",
    ],
  },
  {
    number: "05",
    title: "O que ainda falta entrar nessa história?",
    subtitle:
      "Expectativas, próprios comportamentos e responsabilidade atual.",
    lessons: [
      "Aula 1: Compreender sem justificar",
      "Aula 2: O que você esperava encontrar nessa relação?",
      "Aula 3: Observar os próprios comportamentos",
      "Aula 4: O que está sob sua responsabilidade hoje?",
    ],
  },
  {
    number: "06",
    title: "Encerrar não é descobrir tudo sobre o outro",
    subtitle:
      "Elaborar é diferente de ruminar, sem depender de uma confissão.",
    lessons: [
      "Aula 1: O fim da relação não depende de uma confissão",
      "Aula 2: Elaborar é diferente de ruminar",
      "Aula 3: Recuperar a própria referência",
      "Aula 4: Segurança, próximos passos e o que começa agora",
    ],
  },
];

const faqs = [
  [
    "O curso é em vídeo ou em texto?",
    "100% em texto, sem player de vídeo. Foi estruturado para você ler com calma no celular ou no computador, no seu próprio ritmo, com fichas e exercícios práticos.",
  ],
  [
    "É terapia?",
    "Não. É um curso de psicoeducação. Ele não substitui psicoterapia, avaliação psicológica ou atendimento em situações de risco.",
  ],
  [
    "Serve se eu ainda estou na relação?",
    "Pode servir, desde que não exista ameaça, violência, perseguição ou medo de retaliação. Nesses casos, a prioridade é segurança e apoio adequado.",
  ],
  [
    "É um teste para descobrir se meu ex é narcisista?",
    "Não. O curso não diagnostica ninguém. Ele ensina a observar comportamentos, efeitos e padrões sem depender de um rótulo.",
  ],
  [
    "Como recebo o acesso?",
    "Pagamentos por Pix ou cartão liberam o acesso imediatamente na área de membros da Eduzz (Nutror). No boleto, a liberação acontece em 1 a 3 dias úteis após a compensação bancária.",
  ],
  [
    "E se eu não gostar?",
    "Você tem 7 dias para conhecer o material. O reembolso segue os canais e as condições informadas pela Eduzz.",
  ],
  [
    "Quanto tempo leva?",
    "São 7 módulos e 27 aulas, com cerca de 6 horas somando leitura e exercícios. Você faz no seu ritmo.",
  ],
];

function track(event: string, params: Record<string, unknown> = {}) {
  const w = window as any;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}

function addScript(src: string, id: string) {
  if (document.getElementById(id)) return;
  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function meta(name: string, content: string, property = false) {
  const selector = property
    ? `meta[property="${name}"]`
    : `meta[name="${name}"]`;
  let node = document.querySelector(selector);
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute(property ? "property" : "name", name);
    document.head.appendChild(node);
  }
  node.setAttribute("content", content);
}

function setupPage() {
  useEffect(() => {
    document.documentElement.lang = "pt-BR";
    document.title =
      "Afinal, o que significa superar uma relação? | Jorge Dias";
    meta(
      "description",
      "7 módulos e 27 aulas práticas em texto para quem terminou uma relação difícil, mas continua preso às mesmas perguntas."
    );
    meta("robots", "index, follow");
    let canonical = document.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = SITE_URL;
    meta(
      "og:title",
      "Tentar esquecer à força não funciona. Entenda o que ainda está em aberto.",
      true
    );
    meta(
      "og:description",
      "Um curso psicoeducativo 100% em texto para entender por que uma relação difícil ainda ocupa tanto espaço na sua cabeça.",
      true
    );
    meta("og:type", "website", true);
    meta("og:url", SITE_URL, true);
    meta("og:image", `${base}jorge-banner-frontal.webp`, true);
    meta("twitter:card", "summary_large_image");

    [
      ["sales-preconnect", "https://fonts.googleapis.com"],
      ["sales-preconnect-static", "https://fonts.gstatic.com"],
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
    if (!document.getElementById("sales-fonts")) {
      const font = document.createElement("link");
      font.id = "sales-fonts";
      font.rel = "stylesheet";
      font.href =
        "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=League+Spartan:wght@600;700;800&display=swap";
      document.head.appendChild(font);
    }

    const courseSchema = document.createElement("script");
    courseSchema.id = "sales-course-schema";
    courseSchema.type = "application/ld+json";
    courseSchema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Course",
      name: "Afinal, o que significa superar uma relação?",
      description:
        "Curso psicoeducativo com 7 módulos, 27 aulas em texto e exercícios para compreender relações difíceis, ruminação, culpa, limites e elaboração.",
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
    document.head.appendChild(courseSchema);

    const w = window as any;
    w.dataLayer = w.dataLayer || [];
    if (GTM_ID) {
      w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      addScript(
        `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`,
        "sales-gtm"
      );
    } else if (GOOGLE_ADS_ID) {
      addScript(
        `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`,
        "sales-ads"
      );
      w.gtag = (...args: unknown[]) => w.dataLayer.push(args);
      w.gtag("js", new Date());
      w.gtag("config", GOOGLE_ADS_ID);
    }
    track("view_landing_page");
  }, []);
}

function CTA({
  where,
  children = "Quero acessar o curso",
  label,
  secondary = false,
}: {
  where: string;
  children?: string;
  label?: string;
  secondary?: boolean;
}) {
  const ctaLabel = label ?? children;
  const classes = `inline-flex min-h-14 w-full items-center justify-center rounded-lg px-6 text-center text-base font-bold transition focus:outline-none focus-visible:ring-4 focus-visible:ring-[#e7c66a] sm:w-auto ${secondary ? "border border-[#24262b]/20 bg-white text-[#24262b] hover:bg-[#f7f5ef]" : "bg-[#b4423d] text-white shadow-[0_4px_0_#762c2a] hover:translate-y-[2px] hover:shadow-[0_2px_0_#762c2a]"}`;
  if (!CHECKOUT_URL) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        className={`${classes} cursor-not-allowed bg-[#24262b]/12 text-[#24262b]/50 shadow-none`}
      >
        Checkout em configuração
      </button>
    );
  }
  return (
    <a
      href={CHECKOUT_URL}
      className={classes}
      onClick={() => {
        track("cta_click", { where, value: 130, currency: "BRL" });
        track("begin_checkout", {
          placement: where,
          value: 130,
          currency: "BRL",
        });
      }}
    >
      {ctaLabel}
    </a>
  );
}

function SmallPrint() {
  return (
    <p className="mt-3 text-xs leading-[1.45] text-[#24262b]/55">
      Acesso após confirmação do pagamento · 7 dias de garantia · Eduzz
    </p>
  );
}

function Section({
  children,
  id = "",
  dark = false,
  className = "",
}: {
  children: React.ReactNode;
  id?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`${dark ? "bg-[#24262b] text-white" : "bg-[#fffdf8] text-[#24262b]"} px-5 py-16 md:py-24 ${className}`}
    >
      <div className="mx-auto max-w-[1080px]">{children}</div>
    </section>
  );
}

export default function SalesLetter() {
  setupPage();
  const [showBar, setShowBar] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowBar(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      style={{ fontFamily: "Inter, system-ui, sans-serif" }}
      className="min-h-screen scroll-smooth bg-[#fffdf8] pb-20 text-[#24262b] selection:bg-[#e7c66a]"
    >
      <header className="border-b border-[#24262b]/10 bg-[#fffdf8] px-5 py-4">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between">
          <span style={display} className="text-base font-bold tracking-tight">
            JORGE DIAS{" "}
            <span className="font-normal text-[#24262b]/50">· Psicólogo</span>
          </span>
          <a
            href="#oferta"
            className="hidden rounded-full border border-[#24262b]/20 px-4 py-2 text-xs font-bold md:inline"
          >
            Ver investimento
          </a>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="bg-[#f4eee3] px-5 pb-14 pt-10 md:pb-20 md:pt-16">
          <div className="mx-auto grid max-w-[1180px] items-center gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#e7c66a]/45 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#6e3b2c]">
                Curso online em texto · 7 módulos · 27 aulas
              </div>

              <h1
                style={display}
                className="mb-3 max-w-[700px] text-[2.45rem] font-extrabold leading-[1.06] tracking-[-0.02em] text-[#24262b] md:text-[4.2rem]"
              >
                Tentar “esquecer à força” não funciona.
              </h1>
              <p
                style={display}
                className="mb-5 max-w-[660px] text-[1.45rem] font-bold leading-[1.2] tracking-[-0.01em] text-[#b4423d] md:text-[2.1rem]"
              >
                Você precisa entender o que ainda está em aberto.
              </p>

              <p className="mb-7 max-w-[620px] text-base leading-[1.6] text-[#24262b]/75 md:text-lg">
                Um percurso direto, em texto, para quem terminou uma relação
                difícil, mas continua preso às mesmas perguntas.
              </p>

              <div className="mb-7 flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#24262b]/65">
                <span className="rounded bg-white/70 px-2.5 py-1">
                  100% em texto
                </span>
                <span className="rounded bg-white/70 px-2.5 py-1">
                  ~6h de leitura
                </span>
                <span className="rounded bg-white/70 px-2.5 py-1">
                  +20 exercícios
                </span>
              </div>

              <a
                href="#para-quem"
                className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-lg border-2 border-[#24262b] bg-white px-6 text-center text-base font-bold text-[#24262b] shadow-[0_4px_0_#24262b] transition hover:translate-y-[2px] hover:bg-[#f7f5ef] hover:shadow-[0_2px_0_#24262b] sm:w-auto"
              >
                Entender como funciona <span aria-hidden>↓</span>
              </a>
              <p className="mt-3 text-xs leading-[1.45] text-[#24262b]/55">
                Leia a proposta completa e veja uma amostra real antes de
                decidir.
              </p>
            </div>
            <div className="relative">
              <div
                className="absolute -inset-3 rounded-3xl bg-[#e7c66a]/45 blur-2xl"
                aria-hidden
              />
              <div className="relative overflow-hidden rounded-2xl bg-white shadow-[12px_12px_0_#24262b]">
                <img
                  src={asset("jorge-banner-frontal.webp")}
                  alt="Jorge Dias, psicólogo e autor do curso"
                  width={1800}
                  height={1012}
                  fetchPriority="high"
                  decoding="async"
                  className="h-[300px] w-full object-cover object-[52%_25%] md:h-[430px]"
                />
                <div className="border-t border-[#24262b]/10 px-5 py-4">
                  <p style={display} className="mb-1 text-base font-bold">
                    Uma pergunta que aparece no consultório
                  </p>
                  <p className="mb-0 text-sm leading-[1.45] text-[#24262b]/65">
                    “Eu sei que me fez mal. Então por que não consigo parar de
                    pensar?”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* IDENTIFICAÇÃO */}
        <Section id="para-quem">
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <div>
              <span
                style={display}
                className="text-xs font-bold uppercase tracking-[0.14em] text-[#b4423d]"
              >
                Para quem é este curso
              </span>
              <h2
                style={display}
                className="mt-3 text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] md:text-5xl"
              >
                Quando o término acontece na prática, mas não na sua cabeça.
              </h2>
              <p className="mt-4 text-sm leading-[1.6] text-[#24262b]/65 md:text-base">
                Se pelo menos duas dessas cenas parecerem com a sua rotina
                recente, este material foi desenhado para o momento que você
                está atravessando.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {identificationCards.map((card) => (
                <article
                  key={card.tag}
                  className="rounded-xl border border-[#24262b]/12 border-l-4 border-l-[#b4423d] bg-[#f7f5ef] p-5 shadow-[4px_4px_0_rgba(36,38,43,0.06)]"
                >
                  <span
                    style={display}
                    className="inline-block rounded bg-[#b4423d]/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#b4423d]"
                  >
                    {card.tag}
                  </span>
                  <h3
                    style={display}
                    className="mb-1.5 mt-2.5 text-lg font-bold leading-[1.2] text-[#24262b]"
                  >
                    {card.title}
                  </h3>
                  <p className="mb-0 text-sm leading-[1.55] text-[#24262b]/75">
                    {card.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Section>

        {/* MECANISMO */}
        <Section dark>
          <div className="mx-auto max-w-[860px]">
            <span
              style={display}
              className="text-xs font-bold uppercase tracking-[0.14em] text-[#e7c66a]"
            >
              O problema real
            </span>
            <h2
              style={display}
              className="mt-4 max-w-[760px] text-3xl font-extrabold leading-[1.06] tracking-[-0.02em] text-white md:text-5xl"
            >
              O problema não é falta de força de vontade. É excesso de perguntas
              sem resposta.
            </h2>
            <div className="mt-9 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              <div className="rounded-lg border border-white/10 bg-white/10 p-5 text-base font-semibold text-white">
                Será que eu exagerei?
              </div>
              <div className="rounded-lg border border-white/10 bg-white/10 p-5 text-base font-semibold text-white">
                Os momentos bons foram mentira?
              </div>
              <div className="rounded-lg border border-white/10 bg-white/10 p-5 text-base font-semibold text-white">
                Por que ainda sinto falta?
              </div>
            </div>
            <p className="mt-9 max-w-[700px] text-lg leading-[1.6] text-white/80">
              Dizer “apenas esqueça” ou “corte o contato” não resolve quando sua
              cabeça ainda está tentando fechar a conta. O curso organiza essas
              perguntas para você entender o que aconteceu, sem precisar de uma
              confissão da outra pessoa.
            </p>
          </div>
        </Section>

        {/* PROPOSTA EM TRÊS PASSOS */}
        <Section id="metodo">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span
                style={display}
                className="text-xs font-bold uppercase tracking-[0.14em] text-[#b4423d]"
              >
                O que você aprende
              </span>
              <h2
                style={display}
                className="mt-3 text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] md:text-5xl"
              >
                Um passo a passo prático para sair da confusão.
              </h2>
            </div>
            <p className="max-w-[300px] text-sm leading-[1.5] text-[#24262b]/60">
              Sem promessa de esquecer em sete dias. Sem diagnóstico de
              internet. Sem fingir que relações difíceis são simples.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              [
                "01",
                "Entender",
                "Por que uma relação que te fez mal continua ocupando espaço nos seus pensamentos.",
              ],
              [
                "02",
                "Separar",
                "A diferença entre saudade, culpa, alívio, invalidação e controle.",
              ],
              [
                "03",
                "Encerrar",
                "Como parar de ruminar e assumir o que depende de você hoje, sem esperar um pedido de desculpas.",
              ],
            ].map(([number, title, text]) => (
              <article
                key={number}
                className="rounded-xl border border-[#24262b]/12 bg-[#f7f5ef] p-6 shadow-[4px_4px_0_rgba(36,38,43,0.06)]"
              >
                <span
                  style={display}
                  className="text-4xl font-extrabold text-[#b4423d]/40"
                >
                  {number}
                </span>
                <h3
                  style={display}
                  className="mb-3 mt-5 text-2xl font-extrabold tracking-[-0.01em]"
                >
                  {title}
                </h3>
                <p className="mb-0 text-base leading-[1.55] text-[#24262b]/70">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </Section>

        {/* AMOSTRA */}
        <Section id="amostra" className="bg-[#e9d8c1]">
          <div className="grid items-start gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
            <div>
              <span
                style={display}
                className="text-xs font-bold uppercase tracking-[0.14em] text-[#7c3730]"
              >
                Amostra real
              </span>
              <h2
                style={display}
                className="mt-4 text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] md:text-5xl"
              >
                Leia um trecho antes de decidir.
              </h2>
              <p className="mt-5 text-base leading-[1.6] text-[#24262b]/75">
                Veja como o conteúdo é escrito na prática e o tipo de exercício
                que você recebe ao longo dos 7 módulos.
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#24262b]/10 bg-white shadow-[8px_8px_0_#24262b]">
              {/* Topo editorial */}
              <div className="flex items-center justify-between border-b border-[#24262b]/10 bg-[#faf7f2] px-6 py-3.5 md:px-8">
                <span
                  style={display}
                  className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#6e3b2c]"
                >
                  Módulo 0 · Aula 1
                </span>
                <span className="text-[11px] font-medium text-[#24262b]/50">
                  Como usar este curso
                </span>
              </div>

              {/* Corpo da amostra */}
              <div className="p-6 md:p-8">
                <p className="mb-4 text-[1.02rem] leading-[1.7] text-[#24262b]/85">
                  Seria confortável se existisse um botão capaz de escanear uma
                  relação e imprimir um resultado:{" "}
                  <strong className="font-semibold text-[#24262b]">
                    diagnóstico da história, complicada
                  </strong>
                  ; culpa, 43% sua e 57% da outra pessoa; recomendação, bloquear
                  às 14h37.
                </p>
                <p className="mb-6 text-[1.02rem] leading-[1.7] text-[#24262b]/85">
                  Infelizmente, relações humanas não vêm com manual de
                  instruções nem luz no painel avisando que determinada conversa
                  vai alterar sua autoestima pelos próximos três anos.
                </p>

                <blockquote className="my-7 border-l-[3px] border-[#b4423d] pl-5">
                  <p
                    style={display}
                    className="mb-0 text-lg font-bold leading-[1.3] text-[#b4423d] md:text-xl"
                  >
                    “É como ir ao mercado comprar leite e voltar com uma
                    discussão sobre a infância do caixa, três quilos de culpa e
                    nenhum leite.”
                  </p>
                </blockquote>

                {/* Card de exercício mais limpo */}
                <div className="rounded-xl border border-[#24262b]/10 bg-[#f7f3eb] p-5 md:p-6">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span
                      style={display}
                      className="text-xs font-bold uppercase tracking-[0.08em] text-[#b4423d]"
                    >
                      Exercício · A autópsia da saudade
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#24262b]/60">
                      Módulo 1 · Aula 3
                    </span>
                  </div>
                  <p className="mb-3 text-sm leading-[1.55] text-[#24262b]/75">
                    Escolha um momento específico de saudade e complete:
                  </p>
                  <ul className="mb-0 space-y-2 pl-0 text-sm leading-[1.5] text-[#24262b]/85">
                    {[
                      "Naquele momento eu estava...",
                      "O que eu queria receber era...",
                      "A parte da relação que apareceu na memória foi...",
                      "O que ficou fora dessa memória foi...",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex list-none items-start gap-2.5 rounded-lg bg-white/80 px-3.5 py-2.5"
                      >
                        <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b4423d]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mb-0 mt-5 text-sm leading-[1.55] text-[#24262b]/65">
                  Todas as 27 aulas seguem essa mesma estrutura: explicação
                  direta, exemplos do dia a dia e um exercício prático para
                  aplicar no seu ritmo.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-9">
            <CTA where="sample" label="Quero acessar o curso completo">
              Quero acessar o curso completo
            </CTA>
            <SmallPrint />
          </div>
        </Section>

        {/* MÓDULOS */}
        <Section id="curso">
          <div className="mb-9 max-w-[700px]">
            <span
              style={display}
              className="text-xs font-bold uppercase tracking-[0.14em] text-[#b4423d]"
            >
              O que você recebe
            </span>
            <h2
              style={display}
              className="mt-3 text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] md:text-5xl"
            >
              O que você vai ler nos 7 módulos (27 aulas).
            </h2>
            <p className="mt-4 text-base leading-[1.6] text-[#24262b]/65">
              Cada aula explica um conceito com situações do dia a dia e traz um
              exercício curto para aplicar no seu ritmo. Tudo 100% em texto, sem
              player de vídeo.
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {modules.map((mod) => (
              <details
                key={mod.number}
                open={mod.number === "01"}
                className="group rounded-lg border border-[#24262b]/12 bg-[#f7f5ef] p-5"
              >
                <summary className="flex cursor-pointer list-none items-center gap-4">
                  <span
                    style={display}
                    className="rounded bg-[#b4423d]/10 px-2 py-0.5 text-sm font-extrabold text-[#b4423d]"
                  >
                    {mod.number}
                  </span>
                  <div className="flex-1">
                    <span
                      style={display}
                      className="block text-lg font-bold leading-[1.2]"
                    >
                      {mod.title}
                    </span>
                    <span className="mt-1 block text-xs font-medium text-[#24262b]/55">
                      {mod.lessons.length} aulas em texto
                    </span>
                  </div>
                  <span className="text-2xl text-[#b4423d] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="ml-11 mt-4 border-t border-[#24262b]/10 pt-4">
                  <p className="mb-3 text-sm leading-[1.5] text-[#24262b]/70">
                    {mod.subtitle}
                  </p>
                  <ul className="space-y-1.5 pl-0 text-sm text-[#24262b]/85">
                    {mod.lessons.map((lesson) => (
                      <li key={lesson} className="flex list-none gap-2">
                        <span className="text-[#b4423d]">•</span>
                        <span>{lesson}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </Section>

        {/* AUTOR */}
        <Section className="bg-[#f4eee3]">
          <div className="grid items-center gap-8 md:grid-cols-[0.55fr_1.45fr] md:gap-14">
            <img
              src={asset("jorge-hero-clinic.webp")}
              alt="Jorge Dias, psicólogo"
              width={1500}
              height={1875}
              loading="lazy"
              decoding="async"
              className="h-[360px] w-full rounded-xl object-cover object-top shadow-[8px_8px_0_#24262b] md:h-[430px]"
            />
            <div>
              <span
                style={display}
                className="text-xs font-bold uppercase tracking-[0.14em] text-[#b4423d]"
              >
                Sobre o autor
              </span>
              <h2
                style={display}
                className="mt-3 text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] md:text-5xl"
              >
                Jorge Dias · Psicólogo (CRP 08/31462)
              </h2>
              <p className="mt-5 max-w-[650px] text-base leading-[1.65] text-[#24262b]/75">
                Atendo clinicamente pessoas que enfrentam relações difíceis,
                padrões de controle e términos que parecem não fechar. Reuni
                neste material o percurso que mais faz diferença quando alguém
                diz: “eu sei que me fez mal, mas não consigo parar de pensar
                nisso”.
              </p>
              <div className="mt-6 rounded-lg border-l-4 border-[#b4423d] bg-white/70 px-5 py-4 text-sm font-medium leading-[1.55]">
                Curso psicoeducativo. Não substitui terapia e não diagnostica a
                outra pessoa.
              </div>
            </div>
          </div>
        </Section>

        {/* OFERTA */}
        <Section id="oferta" dark>
          <div className="mx-auto grid max-w-[1000px] items-start gap-10 md:grid-cols-[1fr_0.85fr] md:gap-16">
            <div>
              <span
                style={display}
                className="text-xs font-bold uppercase tracking-[0.14em] text-[#e7c66a]"
              >
                Acesso completo
              </span>
              <h2
                style={display}
                className="mt-3 text-4xl font-extrabold leading-[1.06] tracking-[-0.02em] text-white md:text-6xl"
              >
                Comece a organizar essa história hoje.
              </h2>
              <p className="mt-5 max-w-[540px] text-base leading-[1.65] text-white/80">
                Pelo valor de <strong className="text-white">uma única sessão individual de terapia</strong>, você leva anos de experiência clínica e estudo sobre relações difíceis condensados em um material estruturado, que fica com você para reler sempre que precisar.
              </p>
              <ul className="mt-7 space-y-3 pl-0 text-base text-white/80">
                {[
                  "7 módulos e 27 aulas 100% em texto: leitura rápida no celular, sem vídeo longo nem enrolação",
                  "Cerca de 6 horas de conteúdo",
                  "Mais de 20 fichas e exercícios práticos",
                  "Acesso imediato após confirmação pela Eduzz (Pix e cartão na hora)",
                  "7 dias de garantia pela Eduzz",
                ].map((item) => (
                  <li key={item} className="flex list-none gap-3">
                    <span className="text-[#e7c66a]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7 rounded-lg border border-white/15 bg-white/5 px-5 py-4 text-sm leading-[1.55] text-white/75">
                <strong className="text-white">Não é para você se:</strong> você
                busca uma fórmula para fazer o ex voltar ou um diagnóstico
                clínico da outra pessoa.
              </div>
            </div>
            <div className="rounded-xl bg-[#fffdf8] p-7 text-[#24262b] shadow-[8px_8px_0_#e7c66a]">
              <p
                style={display}
                className="mb-2 text-xs font-bold uppercase tracking-[0.1em] text-[#b4423d]"
              >
                Curso completo
              </p>
              <p
                style={display}
                className="mb-1 text-6xl font-extrabold tracking-[-0.03em]"
              >
                R$ 130
              </p>
              <p className="mb-3 text-sm font-semibold text-[#24262b]/85">
                O mesmo investimento de 1 sessão de terapia para ter acesso ao
                percurso completo de 27 aulas e exercícios.
              </p>
              <p className="mb-6 text-xs leading-[1.5] text-[#24262b]/55">
                Anos de experiência clínica condensados para você consultar no
                seu ritmo. À vista ou parcelado, conforme o checkout da Eduzz.
              </p>
              <CTA where="offer" label="Quero acessar o curso agora">
                Quero acessar o curso agora
              </CTA>
              <SmallPrint />
            </div>
          </div>
        </Section>

        {/* FAQ */}
        <Section>
          <div className="mx-auto max-w-[900px]">
            <h2
              style={display}
              className="mb-8 text-3xl font-extrabold tracking-[-0.02em] md:text-5xl"
            >
              Perguntas frequentes
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              {faqs.map(([question, answer]) => (
                <details
                  key={question}
                  className="rounded-lg border border-[#24262b]/12 bg-[#f7f5ef] p-5"
                >
                  <summary
                    style={display}
                    className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold"
                  >
                    {question}
                    <span className="text-xl text-[#b4423d]">+</span>
                  </summary>
                  <p className="mb-0 mt-4 border-t border-[#24262b]/10 pt-4 text-sm leading-[1.55] text-[#24262b]/65">
                    {answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </Section>

        {/* FINAL */}
        <section className="bg-[#e9d8c1] px-5 py-20 text-center">
          <div className="mx-auto max-w-[700px]">
            <h2
              style={display}
              className="text-4xl font-extrabold leading-[1.06] tracking-[-0.02em] md:text-6xl"
            >
              Comece a organizar essa história hoje.
            </h2>
            <p className="mx-auto mt-5 max-w-[570px] text-base leading-[1.6] text-[#24262b]/70">
              Acesso imediato aos 7 módulos, 27 aulas em texto e mais de 20
              exercícios práticos, com 7 dias de garantia.
            </p>
            <div className="mt-8">
              <CTA where="final" label="Quero acessar o curso agora">
                Quero acessar o curso agora
              </CTA>
              <SmallPrint />
            </div>
          </div>
        </section>

        <section className="bg-[#ead6c8] px-5 py-9">
          <div className="mx-auto max-w-[1080px] text-sm leading-[1.6] text-[#24262b]/75">
            <p
              style={display}
              className="mb-2 text-base font-bold text-[#24262b]"
            >
              Se existe risco, a sua segurança vem primeiro
            </p>
            <p className="mb-0">
              Se há ameaça, perseguição, violência, controle financeiro,
              isolamento, monitoramento ou medo de retaliação, procure ajuda
              adequada. Não use este curso para confrontar alguém que ameaça
              você. Ligue 180 · 190 em emergências · CVV 188.
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-[#fffdf8] px-5 py-8 text-center text-xs leading-[1.6] text-[#24262b]/55">
        <p className="mb-1 font-bold text-[#24262b]">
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

      <div
        className={`fixed inset-x-0 bottom-0 z-50 border-t border-[#24262b]/15 bg-[#fffdf8]/95 px-4 py-3 backdrop-blur transition-transform md:hidden ${showBar ? "translate-y-0" : "translate-y-full"}`}
      >
        <div className="flex items-center gap-3">
          <div className="shrink-0">
            <p style={display} className="mb-0 text-xl font-extrabold">
              R$ 130
            </p>
            <p className="mb-0 text-[10px] text-[#24262b]/55">
              7 dias de garantia
            </p>
          </div>
          <CTA where="sticky" label="Acessar o curso">
            Acessar o curso
          </CTA>
        </div>
      </div>
    </div>
  );
}
