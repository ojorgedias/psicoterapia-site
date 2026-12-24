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

const headingFont = {
  fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
};

const bodyFont = {
  fontFamily: '"DM Sans", system-ui, sans-serif',
};

const serifFont = {
  fontFamily: '"Instrument Serif", Georgia, serif',
};

const traps = [
  {
    number: "01",
    tag: "Falta de ponto final",
    title: "Assuntos que ficaram sem resposta",
    text: "Sua cabeça vira uma sala de roteiristas trabalhando de madrugada, tentando explicar como alguém que era carinhoso virou um estranho sem dar aviso.",
    span: "md:col-span-7",
  },
  {
    number: "02",
    tag: "Falsa saudade",
    title: "Confundir alívio com amor",
    text: "Depois de dias de frieza ou briga, um simples gesto de carinho faz seus ombros relaxarem. Você chama o fim do sufoco de amor verdadeiro.",
    span: "md:col-span-5",
  },
  {
    number: "03",
    tag: "Perder o chão",
    title: "Quando o outro define o que você sente",
    text: "A pessoa insiste que você está exagerando ou inventando coisas. Aos poucos, você para de confiar na própria cabeça e espera a aprovação dela até para ir embora.",
    span: "md:col-span-5",
  },
  {
    number: "04",
    tag: "Quente e frio",
    title: "A gangorra do vai e vem",
    text: "Num dia é carinho, no outro é distância. Sem padrão nenhum, você continua tentando acertar a fórmula para trazer de volta quem essa pessoa era no começo.",
    span: "md:col-span-7",
  },
  {
    number: "05",
    tag: "Culpa de deixar",
    title: "Sentir que o outro precisa de você",
    text: "Quando a pessoa se faz de vítima ou de coitadinha, quem gosta de ajudar fica preso pela culpa. Parece que seguir a própria vida é abandonar alguém incapaz.",
    span: "md:col-span-7",
  },
  {
    number: "06",
    tag: "Esperar a confissão",
    title: "Achar que só acaba se o outro admitir",
    text: "A ideia escondida de que você só vai conseguir fechar essa porta no dia em que a pessoa pedir desculpas de verdade e reconhecer tudo o que fez.",
    span: "md:col-span-5",
  },
];

const modules = [
  {
    number: "00",
    title: "Comece aqui",
    subtitle:
      "O que o curso faz, o que ele não faz e quando a sua segurança vem primeiro.",
    lessons: [
      "Aula 1: Como usar este curso",
      "Aula 2: Quando a reflexão deve esperar",
    ],
  },
  {
    number: "01",
    title: "Sei que essa relação me faz mal. Por que ainda penso nela?",
    subtitle:
      "Pensar não é querer voltar, e precisar falar com o ex não é manter intimidade.",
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
      "Quando a opinião do outro vira o termômetro do seu próprio valor.",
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
      "Carinho e distância, alívio, invalidação, limites e controle disfarçado de cuidado.",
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
      "Como reconhecer o que te machucou sem precisar ser perfeito nem colar rótulo em ninguém.",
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
      "Suas expectativas, suas reações e o que está nas suas mãos hoje.",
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
      "Como parar de rodar em círculos e fechar a história sem esperar confissão.",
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
    "100% em texto, sem player de vídeo. Foi feito para você ler com calma no celular ou no computador, no seu tempo, com fichas e exercícios práticos.",
  ],
  [
    "É terapia?",
    "Não. É um curso de psicoeducação. Ele não substitui psicoterapia, avaliação psicológica nem atendimento em situações de risco.",
  ],
  [
    "Serve se eu ainda estou na relação?",
    "Pode servir, desde que não exista ameaça, violência, perseguição ou medo de retaliação. Nesses casos, a prioridade é a sua segurança e apoio adequado.",
  ],
  [
    "É um teste para descobrir se meu ex é narcisista?",
    "Não. O curso não dá diagnóstico para ninguém. Ele ajuda você a enxergar atitudes, efeitos e padrões sem depender de um rótulo.",
  ],
  [
    "Como recebo o acesso?",
    "Pagamentos por Pix ou cartão liberam o acesso na hora, direto na área de membros da Eduzz (Nutror). No boleto, a liberação leva de 1 a 3 dias úteis depois que o banco confirma.",
  ],
  [
    "E se eu não gostar?",
    "Você tem 7 dias para ler e conhecer o material. Se não fizer sentido, é só pedir o reembolso pelos canais da Eduzz.",
  ],
  [
    "Quanto tempo leva para ler tudo?",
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
      "7 módulos e 27 aulas práticas em texto para quem terminou uma relação difícil, mas ainda não conseguiu tirar a história da cabeça."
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
      "Ficar com o pensamento preso em uma relação que já acabou não significa que ainda exista sentimento.",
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
        "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap";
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
        "Curso psicoeducativo com 7 módulos, 27 aulas em texto e exercícios para entender relações difíceis, culpa, limites e por que o pensamento fica preso após o término.",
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
  label = "Quero acessar o curso",
}: {
  where: string;
  label?: string;
}) {
  const classes =
    "inline-flex min-h-14 w-full items-center justify-center rounded-md bg-[#9c4a3c] px-7 text-center text-sm font-bold tracking-[0.02em] text-white transition hover:bg-[#823b2f] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1f3a3d]/30";
  if (!CHECKOUT_URL) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        className={`${classes} cursor-not-allowed opacity-40`}
      >
        Checkout em configuração
      </button>
    );
  }
  return (
    <a
      href={CHECKOUT_URL}
      style={headingFont}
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
      {label}
    </a>
  );
}

function OfferCard({ where }: { where: string }) {
  return (
    <div className="rounded-xl border border-[#182122]/12 bg-white p-7 text-[#182122] md:p-9">
      <p
        style={headingFont}
        className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#9c4a3c]"
      >
        Acesso completo · 7 módulos · 27 aulas
      </p>
      <div className="mb-1 flex items-baseline gap-2">
        <span className="text-base font-medium text-[#182122]/60">12x de</span>
        <span
          style={headingFont}
          className="text-5xl font-extrabold tracking-[-0.03em] text-[#1f3a3d] md:text-6xl"
        >
          R$ 10,83
        </span>
      </div>
      <p className="mb-5 text-sm text-[#182122]/70">
        ou <strong className="text-[#182122]">R$ 130 à vista</strong> (o mesmo
        valor de uma única sessão de terapia)
      </p>
      <div className="mb-6 border-t border-[#182122]/10 pt-4 text-xs leading-[1.6] text-[#182122]/60">
        Anos de experiência clínica em relações difíceis reunidos em um material
        que fica com você para ler e consultar sempre que precisar.
      </div>
      <CTA where={where} label="Quero acessar o curso agora" />
      <p className="mb-0 mt-3 text-xs leading-[1.45] text-[#182122]/50">
        Pix e cartão liberam na hora · 7 dias de garantia · Eduzz
      </p>
    </div>
  );
}

export default function SalesLetter() {
  setupPage();
  const [activeMod, setActiveMod] = useState("01");
  const currentModule =
    modules.find((m) => m.number === activeMod) ?? modules[1];

  return (
    <div
      style={bodyFont}
      className="min-h-screen scroll-smooth bg-[#f5f4f0] text-[#182122] selection:bg-[#1f3a3d] selection:text-white"
    >
      {/* HEADER */}
      <header className="border-b border-[#182122]/10 bg-[#f5f4f0]/95 px-5 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between">
          <span
            style={headingFont}
            className="text-sm font-bold tracking-[-0.01em] text-[#1f3a3d]"
          >
            Jorge Dias{" "}
            <span className="font-normal text-[#182122]/45">· Psicólogo</span>
          </span>
          <a
            href="#oferta-1"
            style={headingFont}
            className="hidden rounded-full border border-[#1f3a3d]/25 px-4 py-1.5 text-xs font-semibold text-[#1f3a3d] transition hover:bg-[#1f3a3d] hover:text-white md:inline"
          >
            Ver o curso
          </a>
        </div>
      </header>

      <main>
        {/* ONDA 1 — 1. HERO ASSIMÉTRICO */}
        <section className="border-b border-[#182122]/10 px-5 pb-14 pt-10 md:pb-20 md:pt-14">
          <div className="mx-auto grid max-w-[1160px] items-start gap-10 md:grid-cols-12 md:gap-12">
            {/* Coluna principal */}
            <div className="md:col-span-7">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#1f3a3d]/20 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1f3a3d]">
                Curso online em texto · 7 módulos · 27 aulas
              </div>

              <h1
                style={headingFont}
                className="mb-3 text-[2.3rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#182122] md:text-[3.85rem]"
              >
                Tentar “esquecer à força” não funciona.
              </h1>
              <p
                style={serifFont}
                className="mb-6 text-[1.95rem] italic leading-[1.12] text-[#9c4a3c] md:text-[2.65rem]"
              >
                Você precisa entender o que ainda está em aberto.
              </p>

              {/* Faixa de tese com destaque */}
              <div className="mb-7 rounded-r-xl border-l-4 border-[#1f3a3d] bg-white px-5 py-4 md:px-6 md:py-5">
                <p className="mb-0 text-base leading-[1.68] text-[#182122]/85 md:text-[1.06rem]">
                  <strong
                    style={headingFont}
                    className="font-bold text-[#1f3a3d]"
                  >
                    Ficar com o pensamento preso em um relacionamento que já
                    acabou não significa que ainda exista sentimento.
                  </strong>{" "}
                  A sua cabeça não repete só o que ela quer de volta: ela repete
                  tudo o que não conseguiu entender.
                </p>
              </div>

              <a
                href="#o-que-prende"
                style={headingFont}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#1f3a3d] underline decoration-[#9c4a3c] decoration-2 underline-offset-4 transition hover:text-[#9c4a3c]"
              >
                Entenda o que ainda prende você <span aria-hidden>↓</span>
              </a>
            </div>

            {/* Coluna lateral assimétrica: legenda EM CIMA + foto menor */}
            <div className="md:col-span-5 md:mt-6">
              <div className="overflow-hidden rounded-xl border border-[#182122]/12 bg-white">
                <div className="border-b border-[#182122]/10 px-5 py-4">
                  <p
                    style={serifFont}
                    className="mb-1 text-lg italic leading-none text-[#9c4a3c]"
                  >
                    Nota de consultório
                  </p>
                  <p
                    style={headingFont}
                    className="mb-1.5 text-sm font-bold text-[#182122]"
                  >
                    Uma pergunta que sempre aparece
                  </p>
                  <p className="mb-0 text-sm leading-[1.45] text-[#182122]/65">
                    “Eu sei que me fez mal. Então por que não consigo parar de
                    pensar?”
                  </p>
                </div>
                <img
                  src={asset("jorge-banner-frontal.webp")}
                  alt="Jorge Dias, psicólogo e autor do curso"
                  width={1800}
                  height={1012}
                  fetchPriority="high"
                  decoding="async"
                  className="h-[215px] w-full object-cover object-[52%_22%] md:h-[260px]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ONDA 1 — 2. GALERIA ASSIMÉTRICA: 6 COISAS QUE PRENDEM */}
        <section id="o-que-prende" className="px-5 py-16 md:py-24">
          <div className="mx-auto max-w-[1160px]">
            <div className="mb-10 max-w-[660px]">
              <span
                style={serifFont}
                className="text-xl italic text-[#9c4a3c]"
              >
                Além do clichê
              </span>
              <h2
                style={headingFont}
                className="mt-1 text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-[#182122] md:text-5xl"
              >
                6 coisas que mantêm você preso (mesmo depois do fim).
              </h2>
              <p className="mt-4 text-sm leading-[1.65] text-[#182122]/70 md:text-base">
                Se você acha que ainda pensa nessa pessoa só porque “não teve
                força de vontade”, olha o que costuma estar rodando por trás da
                sua cabeça.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-12">
              {traps.map((item) => (
                <article
                  key={item.number}
                  className={`${item.span} flex flex-col justify-between rounded-xl border border-[#182122]/10 bg-white p-6`}
                >
                  <div className="mb-4 flex items-center justify-between border-b border-[#182122]/8 pb-3">
                    <span
                      style={headingFont}
                      className="text-xs font-bold uppercase tracking-[0.1em] text-[#1f3a3d]/70"
                    >
                      {item.tag}
                    </span>
                    <span
                      style={serifFont}
                      className="text-2xl italic leading-none text-[#9c4a3c]"
                    >
                      {item.number}
                    </span>
                  </div>
                  <div>
                    <h3
                      style={headingFont}
                      className="mb-2 text-lg font-bold leading-[1.25] text-[#182122]"
                    >
                      {item.title}
                    </h3>
                    <p className="mb-0 text-sm leading-[1.65] text-[#182122]/75">
                      {item.text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ONDA 1 — 3. DOSSIÊ INTERATIVO DOS 7 MÓDULOS / 27 AULAS */}
        <section
          id="curso"
          className="border-y border-[#182122]/10 bg-white px-5 py-16 md:py-24"
        >
          <div className="mx-auto max-w-[1160px]">
            <div className="mb-10 max-w-[700px]">
              <span
                style={serifFont}
                className="text-xl italic text-[#9c4a3c]"
              >
                Por dentro do curso
              </span>
              <h2
                style={headingFont}
                className="mt-1 text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-[#182122] md:text-5xl"
              >
                Os 7 módulos e as 27 aulas que você vai ler.
              </h2>
              <p className="mt-4 text-base leading-[1.65] text-[#182122]/70">
                Toque em um módulo para abrir a ficha com todas as aulas. Tudo
                100% em texto, direto ao ponto e com exercício prático.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-12 md:items-start">
              {/* Abas laterais de dossiê */}
              <div className="flex flex-col gap-2 md:col-span-5">
                {modules.map((mod) => {
                  const isActive = mod.number === activeMod;
                  return (
                    <button
                      key={mod.number}
                      type="button"
                      onClick={() => setActiveMod(mod.number)}
                      className={`flex items-start gap-3.5 rounded-lg border px-4 py-3.5 text-left transition ${
                        isActive
                          ? "border-[#1f3a3d] bg-[#1f3a3d] text-white"
                          : "border-[#182122]/10 bg-[#f5f4f0] text-[#182122] hover:border-[#1f3a3d]/40"
                      }`}
                    >
                      <span
                        style={serifFont}
                        className={`text-xl italic leading-none ${
                          isActive ? "text-[#f2d0c6]" : "text-[#9c4a3c]"
                        }`}
                      >
                        {mod.number}
                      </span>
                      <div className="flex-1">
                        <span
                          style={headingFont}
                          className="block text-sm font-bold leading-[1.3]"
                        >
                          {mod.title}
                        </span>
                        <span
                          className={`mt-1 block text-xs ${
                            isActive ? "text-white/70" : "text-[#182122]/55"
                          }`}
                        >
                          {mod.lessons.length} aulas em texto
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Ficha do módulo selecionado */}
              <div className="rounded-xl border border-[#182122]/12 bg-[#f5f4f0] p-6 md:col-span-7 md:sticky md:top-8 md:p-8">
                <div className="mb-4 flex items-center justify-between border-b border-[#182122]/10 pb-4">
                  <span
                    style={headingFont}
                    className="text-xs font-bold uppercase tracking-[0.12em] text-[#9c4a3c]"
                  >
                    Módulo {currentModule.number}
                  </span>
                  <span className="rounded-full bg-white px-3 py-0.5 text-xs font-medium text-[#1f3a3d]">
                    {currentModule.lessons.length} aulas
                  </span>
                </div>
                <h3
                  style={headingFont}
                  className="mb-2 text-2xl font-extrabold leading-[1.2] text-[#182122]"
                >
                  {currentModule.title}
                </h3>
                <p className="mb-6 text-sm leading-[1.6] text-[#182122]/70">
                  {currentModule.subtitle}
                </p>
                <ul className="mb-0 space-y-2.5 pl-0">
                  {currentModule.lessons.map((lesson, idx) => (
                    <li
                      key={lesson}
                      className="flex list-none items-start gap-3 rounded-lg border border-[#182122]/8 bg-white px-4 py-3 text-sm leading-[1.45] text-[#182122]/85"
                    >
                      <span
                        style={serifFont}
                        className="text-lg italic leading-none text-[#1f3a3d]"
                      >
                        {idx + 1}.
                      </span>
                      <span>{lesson.replace(/^Aula \d+:\s*/, "")}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ONDA 1 — 4. AUTORIDADE */}
        <section className="px-5 py-16 md:py-24">
          <div className="mx-auto grid max-w-[1040px] items-center gap-8 md:grid-cols-12 md:gap-12">
            <div className="overflow-hidden rounded-xl border border-[#182122]/12 bg-white md:col-span-4">
              <img
                src={asset("jorge-hero-clinic.webp")}
                alt="Jorge Dias, psicólogo"
                width={1500}
                height={1875}
                loading="lazy"
                decoding="async"
                className="h-[260px] w-full object-cover object-top md:h-[340px]"
              />
            </div>
            <div className="md:col-span-8">
              <span
                style={serifFont}
                className="text-xl italic text-[#9c4a3c]"
              >
                Quem escreveu este material
              </span>
              <h2
                style={headingFont}
                className="mt-1 text-3xl font-extrabold leading-[1.1] tracking-[-0.025em] text-[#182122] md:text-4xl"
              >
                Jorge Dias · Psicólogo (CRP 08/31462)
              </h2>
              <p className="mt-4 max-w-[620px] text-base leading-[1.7] text-[#182122]/75">
                Atendo há anos pessoas que saíram de relações difíceis,
                confusas ou cheias de controle, mas continuam presas nas mesmas
                perguntas. Condensei neste curso tudo o que mais ajuda no
                consultório quando alguém diz: “eu sei que me fez mal, mas não
                consigo parar de pensar nisso”.
              </p>
              <div className="mt-5 rounded-r-lg border-l-2 border-[#1f3a3d] bg-white px-4 py-3 text-sm text-[#182122]/70">
                Material de psicoeducação. Não substitui terapia e não dá
                diagnóstico para a outra pessoa.
              </div>
            </div>
          </div>
        </section>

        {/* ONDA 1 — 5. PRIMEIRO CTA */}
        <section
          id="oferta-1"
          className="bg-[#1f3a3d] px-5 py-16 text-white md:py-24"
        >
          <div className="mx-auto grid max-w-[1040px] items-center gap-10 md:grid-cols-12 md:gap-14">
            <div className="md:col-span-6">
              <span
                style={serifFont}
                className="text-xl italic text-[#f2d0c6]"
              >
                Comece hoje
              </span>
              <h2
                style={headingFont}
                className="mt-2 text-3xl font-extrabold leading-[1.1] tracking-[-0.025em] text-white md:text-5xl"
              >
                Anos de experiência clínica pelo valor de uma única sessão.
              </h2>
              <p className="mt-5 text-base leading-[1.7] text-white/80">
                Em vez de gastar meses procurando respostas soltas na internet,
                você recebe 7 módulos, 27 aulas diretas em texto e mais de 20
                exercícios práticos para consultar sempre que a cabeça voltar no
                mesmo assunto.
              </p>
            </div>
            <div className="md:col-span-6">
              <OfferCard where="offer_1" />
            </div>
          </div>
        </section>

        {/* ONDA 2 — 6. APROFUNDAMENTO: O PROBLEMA */}
        <section className="px-5 py-16 md:py-24">
          <div className="mx-auto max-w-[740px]">
            <span style={serifFont} className="text-xl italic text-[#9c4a3c]">
              Para quem quer entender mais fundo
            </span>
            <h2
              style={headingFont}
              className="mt-1 text-3xl font-extrabold leading-[1.1] tracking-[-0.025em] text-[#182122] md:text-4xl"
            >
              Por que “só bloquear” não resolve quando a cabeça continua
              rodando em círculos?
            </h2>
            <p className="mt-6 text-lg leading-[1.75] text-[#182122]/80">
              É tarde. Você abre uma conversa antiga “só para ver uma data” e,
              meia hora depois, sabe até o horário exato de cada mensagem, mas
              não entendeu nada de novo. O celular continua sendo só um celular,
              e você continua se sentindo mal.
            </p>
            <p className="mt-4 text-lg leading-[1.75] text-[#182122]/80">
              Ficar repetindo a mesma dúvida cansa, mas não fecha a história. O
              que fecha a história é enxergar com clareza o que aconteceu, sem
              precisar virar detetive da vida do outro nem ficar esperando uma
              confissão que talvez nunca chegue.
            </p>
          </div>
        </section>

        {/* ONDA 2 — 7. O CAMINHO CERTO */}
        <section className="border-y border-[#182122]/10 bg-white px-5 py-16 md:py-20">
          <div className="mx-auto max-w-[1080px]">
            <div className="mb-9 max-w-[640px]">
              <span
                style={serifFont}
                className="text-xl italic text-[#9c4a3c]"
              >
                O caminho certo
              </span>
              <h2
                style={headingFont}
                className="mt-1 text-3xl font-extrabold leading-[1.1] tracking-[-0.025em] text-[#182122] md:text-4xl"
              >
                Três passos simples para sair da confusão.
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                [
                  "01",
                  "Entender",
                  "Por que uma relação que te fez mal ainda aparece na sua cabeça o tempo todo.",
                ],
                [
                  "02",
                  "Separar",
                  "O que é saudade, o que é culpa, o que é alívio e o que foi controle disfarçado de cuidado.",
                ],
                [
                  "03",
                  "Fechar a porta",
                  "Como cuidar do que depende de você hoje, sem ficar preso esperando um pedido de desculpas.",
                ],
              ].map(([number, title, text]) => (
                <article
                  key={number}
                  className="rounded-xl border border-[#182122]/10 bg-[#f5f4f0] p-6"
                >
                  <span
                    style={serifFont}
                    className="text-3xl italic text-[#9c4a3c]"
                  >
                    {number}
                  </span>
                  <h3
                    style={headingFont}
                    className="mb-2 mt-3 text-xl font-bold text-[#182122]"
                  >
                    {title}
                  </h3>
                  <p className="mb-0 text-sm leading-[1.6] text-[#182122]/75">
                    {text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ONDA 2 — 8. AMOSTRA REAL DO CONTEÚDO PAGO */}
        <section id="amostra" className="px-5 py-16 md:py-24">
          <div className="mx-auto grid max-w-[1120px] items-start gap-8 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-4">
              <span
                style={serifFont}
                className="text-xl italic text-[#9c4a3c]"
              >
                Amostra real
              </span>
              <h2
                style={headingFont}
                className="mt-1 text-3xl font-extrabold leading-[1.1] tracking-[-0.025em] text-[#182122] md:text-4xl"
              >
                Leia um trecho antes de decidir.
              </h2>
              <p className="mt-4 text-sm leading-[1.65] text-[#182122]/70 md:text-base">
                Veja como as aulas são escritas na prática e um exemplo real de
                exercício que você vai encontrar lá dentro.
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#182122]/12 bg-white md:col-span-8">
              <div className="flex items-center justify-between border-b border-[#182122]/10 bg-[#f5f4f0] px-6 py-3.5 md:px-8">
                <span
                  style={headingFont}
                  className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#1f3a3d]"
                >
                  Módulo 0 · Aula 1
                </span>
                <span
                  style={serifFont}
                  className="text-base italic text-[#182122]/60"
                >
                  Como usar este curso
                </span>
              </div>

              <div className="p-6 md:p-8">
                <p className="mb-4 text-[1.02rem] leading-[1.72] text-[#182122]/85">
                  Seria ótimo se existisse um botão capaz de escanear uma
                  relação e imprimir um resultado:{" "}
                  <strong className="font-semibold text-[#182122]">
                    diagnóstico da história, complicada
                  </strong>
                  ; culpa, 43% sua e 57% da outra pessoa; recomendação, bloquear
                  às 14h37.
                </p>
                <p className="mb-6 text-[1.02rem] leading-[1.72] text-[#182122]/85">
                  Infelizmente, relações humanas não vêm com manual de
                  instruções nem luz no painel avisando que uma conversa vai
                  mexer com a sua autoestima pelos próximos três anos.
                </p>

                <blockquote className="my-7 border-l-2 border-[#9c4a3c] pl-5">
                  <p
                    style={serifFont}
                    className="mb-0 text-2xl italic leading-[1.3] text-[#9c4a3c]"
                  >
                    “É como ir ao mercado comprar leite e voltar com uma
                    discussão sobre a infância do caixa, três quilos de culpa e
                    nenhum leite.”
                  </p>
                </blockquote>

                <div className="rounded-lg border border-[#182122]/10 bg-[#f5f4f0] p-5 md:p-6">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span
                      style={headingFont}
                      className="text-xs font-bold uppercase tracking-[0.08em] text-[#1f3a3d]"
                    >
                      Exercício · A autópsia da saudade
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#182122]/60">
                      Módulo 1 · Aula 3
                    </span>
                  </div>
                  <p className="mb-3 text-sm leading-[1.55] text-[#182122]/70">
                    Escolha um momento em que bateu saudade e complete:
                  </p>
                  <ul className="mb-0 space-y-2 pl-0 text-sm leading-[1.5] text-[#182122]/85">
                    {[
                      "Naquele momento eu estava...",
                      "O que eu queria receber era...",
                      "A parte da relação que apareceu na memória foi...",
                      "O que ficou fora dessa memória foi...",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex list-none items-center gap-2.5 rounded-md border border-[#182122]/6 bg-white px-3.5 py-2.5"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#9c4a3c]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mb-0 mt-5 text-sm leading-[1.6] text-[#182122]/60">
                  Todas as 27 aulas seguem essa mesma linha: explicação simples,
                  cenas do dia a dia e um exercício prático para aplicar no seu
                  ritmo.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ONDA 2 — 9. SEGUNDO CTA FINAL */}
        <section
          id="oferta-final"
          className="bg-[#1f3a3d] px-5 py-16 text-white md:py-24"
        >
          <div className="mx-auto grid max-w-[1040px] items-center gap-10 md:grid-cols-12 md:gap-14">
            <div className="md:col-span-6">
              <span
                style={serifFont}
                className="text-xl italic text-[#f2d0c6]"
              >
                Pronto para começar?
              </span>
              <h2
                style={headingFont}
                className="mt-2 text-3xl font-extrabold leading-[1.1] tracking-[-0.025em] text-white md:text-5xl"
              >
                Comece a organizar essa história hoje.
              </h2>
              <ul className="mt-6 space-y-3 pl-0 text-base text-white/85">
                {[
                  "7 módulos e 27 aulas 100% em texto para ler no celular",
                  "Cerca de 6 horas de leitura e prática",
                  "Mais de 20 fichas e exercícios práticos",
                  "Pix e cartão liberam na hora pela Eduzz",
                  "7 dias de garantia",
                ].map((item) => (
                  <li key={item} className="flex list-none gap-3">
                    <span className="text-[#f2d0c6]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-lg border border-white/15 bg-white/10 px-4 py-3.5 text-sm leading-[1.55] text-white/80">
                <strong className="text-white">Não é para você se:</strong> você
                procura uma fórmula para fazer o ex voltar ou um diagnóstico da
                outra pessoa.
              </div>
            </div>
            <div className="md:col-span-6">
              <OfferCard where="offer_final" />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-5 py-16 md:py-20">
          <div className="mx-auto max-w-[900px]">
            <h2
              style={headingFont}
              className="mb-8 text-3xl font-extrabold tracking-[-0.025em] text-[#182122] md:text-4xl"
            >
              Perguntas frequentes
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              {faqs.map(([question, answer]) => (
                <details
                  key={question}
                  className="rounded-lg border border-[#182122]/10 bg-white p-5"
                >
                  <summary
                    style={headingFont}
                    className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#182122]"
                  >
                    {question}
                    <span className="text-lg text-[#9c4a3c]">+</span>
                  </summary>
                  <p className="mb-0 mt-3.5 border-t border-[#182122]/8 pt-3.5 text-sm leading-[1.6] text-[#182122]/65">
                    {answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-[#9c4a3c]/20 bg-[#efe6e1] px-5 py-8">
          <div className="mx-auto max-w-[1080px] text-sm leading-[1.6] text-[#182122]/75">
            <p
              style={headingFont}
              className="mb-1.5 text-sm font-bold text-[#9c4a3c]"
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

      <footer className="border-t border-[#182122]/10 bg-[#f5f4f0] px-5 py-8 text-center text-xs leading-[1.6] text-[#182122]/55">
        <p className="mb-1 font-bold text-[#182122]">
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
    </div>
  );
}
