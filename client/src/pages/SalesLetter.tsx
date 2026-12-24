import { useEffect } from "react";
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

const editorialSerif = {
  fontFamily: '"Newsreader", Georgia, serif',
};

const traps = [
  {
    number: "01",
    tag: "Falta de ponto final",
    title: "Assuntos que ficaram sem resposta",
    text: "Sua cabeça vira uma sala de roteiristas trabalhando de madrugada, tentando explicar como alguém que era carinhoso virou um estranho sem dar aviso.",
  },
  {
    number: "02",
    tag: "Falsa saudade",
    title: "Confundir alívio com amor",
    text: "Depois de dias de frieza ou briga, um simples gesto de carinho faz seus ombros relaxarem. Você chama o fim do sufoco de amor verdadeiro.",
  },
  {
    number: "03",
    tag: "Perder o chão",
    title: "Quando o outro define o que você sente",
    text: "A pessoa insiste que você está exagerando ou inventando coisas. Aos poucos, você para de confiar na própria cabeça e espera a aprovação dela até para ir embora.",
  },
  {
    number: "04",
    tag: "Quente e frio",
    title: "A gangorra do vai e vem",
    text: "Num dia é carinho, no outro é distância. Sem padrão nenhum, você continua tentando acertar a fórmula para trazer de volta quem essa pessoa era no começo.",
  },
  {
    number: "05",
    tag: "Culpa de deixar",
    title: "Sentir que o outro precisa de você",
    text: "Quando a pessoa se faz de vítima ou de coitadinha, quem gosta de ajudar fica preso pela culpa. Parece que seguir a própria vida é abandonar alguém incapaz.",
  },
  {
    number: "06",
    tag: "Esperar a confissão",
    title: "Achar que só acaba se o outro admitir",
    text: "A ideia escondida de que você só vai conseguir fechar essa porta no dia em que a pessoa pedir desculpas de verdade e reconhecer tudo o que fez.",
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
        "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=League+Spartan:wght@600;700;800&family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&display=swap";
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
    "inline-flex min-h-14 w-full items-center justify-center rounded-sm bg-[#d4b46a] px-7 text-center text-sm font-bold uppercase tracking-[0.08em] text-[#121418] transition hover:bg-[#e2c683] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#d4b46a]/40";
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
    <div className="rounded-sm border border-[#d4b46a]/35 bg-[#191c22] p-7 text-[#f4efe6] md:p-9">
      <p
        style={display}
        className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#d4b46a]"
      >
        Acesso completo · 7 módulos · 27 aulas
      </p>
      <div className="mb-1 flex items-baseline gap-2.5">
        <span className="text-base font-medium text-[#f4efe6]/65">12x de</span>
        <span
          style={display}
          className="text-5xl font-extrabold tracking-[-0.03em] text-[#f4efe6] md:text-6xl"
        >
          R$ 10,83
        </span>
      </div>
      <p className="mb-5 text-sm text-[#f4efe6]/70">
        ou <strong className="text-[#d4b46a]">R$ 130 à vista</strong> (o mesmo
        valor de uma única sessão de terapia)
      </p>
      <div className="mb-6 border-t border-white/10 pt-5 text-xs leading-[1.6] text-[#f4efe6]/60">
        Anos de experiência clínica em relações difíceis reunidos em um material
        que fica com você para ler e consultar sempre que precisar.
      </div>
      <CTA where={where} label="Quero acessar o curso agora" />
      <p className="mb-0 mt-3.5 text-xs leading-[1.45] text-[#f4efe6]/50">
        Pix e cartão liberam na hora · 7 dias de garantia · Eduzz
      </p>
    </div>
  );
}

function Section({
  children,
  id = "",
  surface = "base",
  className = "",
}: {
  children: React.ReactNode;
  id?: string;
  surface?: "base" | "elevated" | "warm";
  className?: string;
}) {
  const tone =
    surface === "elevated"
      ? "bg-[#181b21] text-[#f4efe6]"
      : surface === "warm"
        ? "bg-[#1d1b18] text-[#f4efe6]"
        : "bg-[#121418] text-[#f4efe6]";
  return (
    <section id={id} className={`${tone} px-5 py-16 md:py-24 ${className}`}>
      <div className="mx-auto max-w-[1080px]">{children}</div>
    </section>
  );
}

export default function SalesLetter() {
  setupPage();

  return (
    <div
      style={{ fontFamily: "Inter, system-ui, sans-serif" }}
      className="min-h-screen scroll-smooth bg-[#121418] text-[#f4efe6] selection:bg-[#d4b46a] selection:text-[#121418]"
    >
      <header className="border-b border-white/10 bg-[#121418]/95 px-5 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-[1140px] items-center justify-between">
          <span style={display} className="text-sm font-bold tracking-[0.06em]">
            JORGE DIAS{" "}
            <span className="font-normal text-[#f4efe6]/45">· Psicólogo</span>
          </span>
          <a
            href="#oferta-1"
            className="hidden rounded-sm border border-[#d4b46a]/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#d4b46a] transition hover:bg-[#d4b46a]/10 md:inline"
          >
            Ver o curso
          </a>
        </div>
      </header>

      <main>
        {/* ONDA 1 — 1. HERO */}
        <section className="border-b border-white/10 bg-[#121418] px-5 pb-14 pt-10 md:pb-20 md:pt-16">
          <div className="mx-auto grid max-w-[1140px] items-start gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-14">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-sm border border-[#d4b46a]/30 bg-[#d4b46a]/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d4b46a]">
                Curso online em texto · 7 módulos · 27 aulas
              </div>

              <h1
                style={display}
                className="mb-3 max-w-[700px] text-[2.4rem] font-extrabold leading-[1.05] tracking-[-0.025em] text-[#f4efe6] md:text-[4.15rem]"
              >
                Tentar “esquecer à força” não funciona.
              </h1>
              <p
                style={editorialSerif}
                className="mb-6 max-w-[650px] text-[1.4rem] italic leading-[1.25] text-[#d4b46a] md:text-[2rem]"
              >
                Você precisa entender o que ainda está em aberto.
              </p>

              {/* TESE EM DESTAQUE */}
              <div className="mb-7 max-w-[630px] rounded-sm border-l-2 border-[#d4b46a] bg-[#191c22] px-5 py-4">
                <p className="mb-0 text-base leading-[1.68] text-[#f4efe6]/85 md:text-[1.06rem]">
                  <strong className="font-semibold text-[#f4efe6]">
                    Ficar com o pensamento preso em um relacionamento que já
                    acabou não significa que ainda exista sentimento.
                  </strong>{" "}
                  A sua cabeça não repete só o que ela quer de volta: ela repete
                  tudo o que não conseguiu entender.
                </p>
              </div>

              <a
                href="#o-que-prende"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#d4b46a] transition hover:text-[#f4efe6]"
              >
                Entenda o que ainda prende você <span aria-hidden>↓</span>
              </a>
            </div>

            {/* CARTÃO INVERTIDO: LEGENDA EM CIMA (2 TIPOGRAFIAS) + FOTO MENOR */}
            <div className="overflow-hidden rounded-sm border border-white/12 bg-[#181b21]">
              <div className="border-b border-white/10 px-5 py-4">
                <p
                  style={editorialSerif}
                  className="mb-1 text-xs italic tracking-[0.04em] text-[#d4b46a]"
                >
                  Nota de consultório
                </p>
                <p
                  style={display}
                  className="mb-1.5 text-base font-bold leading-[1.2] text-[#f4efe6]"
                >
                  Uma pergunta que sempre aparece
                </p>
                <p className="mb-0 text-sm leading-[1.45] text-[#f4efe6]/65">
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
                className="h-[220px] w-full object-cover object-[52%_22%] md:h-[270px]"
              />
            </div>
          </div>
        </section>

        {/* ONDA 1 — 2. AS 6 COISAS QUE MANTÊM VOCÊ PRESO (LISTA EDITORIAL) */}
        <Section id="o-que-prende" surface="elevated">
          <div className="grid gap-10 md:grid-cols-[0.78fr_1.22fr] md:gap-16">
            <div className="md:sticky md:top-10 md:self-start">
              <span
                style={editorialSerif}
                className="text-sm italic text-[#d4b46a]"
              >
                Além do clichê
              </span>
              <h2
                style={display}
                className="mt-2 text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#f4efe6] md:text-5xl"
              >
                6 coisas que mantêm você preso (mesmo depois do fim).
              </h2>
              <p className="mt-4 text-sm leading-[1.65] text-[#f4efe6]/65 md:text-base">
                Se você acha que ainda pensa nessa pessoa só porque “não teve
                força de vontade”, olha o que costuma estar rodando por trás da
                sua cabeça.
              </p>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {traps.map((item) => (
                <article
                  key={item.number}
                  className="grid gap-2 py-6 sm:grid-cols-[76px_1fr] sm:gap-5"
                >
                  <div className="pt-0.5">
                    <span
                      style={display}
                      className="text-2xl font-extrabold text-[#d4b46a]"
                    >
                      {item.number}
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#f4efe6]/45">
                      {item.tag}
                    </span>
                    <h3
                      style={display}
                      className="mb-1.5 mt-1 text-xl font-bold leading-[1.2] text-[#f4efe6]"
                    >
                      {item.title}
                    </h3>
                    <p className="mb-0 text-sm leading-[1.65] text-[#f4efe6]/75">
                      {item.text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Section>

        {/* ONDA 1 — 3. CONTEÚDO COMPLETO (7 MÓDULOS / 27 AULAS) */}
        <Section id="curso" surface="base">
          <div className="mb-9 max-w-[720px]">
            <span
              style={editorialSerif}
              className="text-sm italic text-[#d4b46a]"
            >
              Por dentro do curso
            </span>
            <h2
              style={display}
              className="mt-2 text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] md:text-5xl"
            >
              Os 7 módulos e as 27 aulas que você vai ler.
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-[#f4efe6]/70">
              Cada aula explica um ponto de forma direta, com exemplos reais e
              um exercício curto para fazer no seu ritmo. Tudo 100% em texto,
              sem vídeo longo nem enrolação.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {modules.map((mod) => (
              <details
                key={mod.number}
                open={mod.number === "01"}
                className="group rounded-sm border border-white/10 bg-[#181b21] p-5"
              >
                <summary className="flex cursor-pointer list-none items-center gap-4">
                  <span
                    style={display}
                    className="rounded-sm border border-[#d4b46a]/30 bg-[#d4b46a]/10 px-2.5 py-0.5 text-sm font-extrabold text-[#d4b46a]"
                  >
                    {mod.number}
                  </span>
                  <div className="flex-1">
                    <span
                      style={display}
                      className="block text-lg font-bold leading-[1.2] text-[#f4efe6]"
                    >
                      {mod.title}
                    </span>
                    <span className="mt-1 block text-xs font-medium text-[#f4efe6]/50">
                      {mod.lessons.length} aulas em texto
                    </span>
                  </div>
                  <span className="text-xl text-[#d4b46a] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="ml-12 mt-4 border-t border-white/10 pt-4">
                  <p className="mb-3 text-sm leading-[1.55] text-[#f4efe6]/65">
                    {mod.subtitle}
                  </p>
                  <ul className="space-y-1.5 pl-0 text-sm text-[#f4efe6]/85">
                    {mod.lessons.map((lesson) => (
                      <li key={lesson} className="flex list-none gap-2.5">
                        <span className="text-[#d4b46a]">·</span>
                        <span>{lesson}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </Section>

        {/* ONDA 1 — 4. AUTORIDADE */}
        <Section surface="elevated">
          <div className="grid items-center gap-8 md:grid-cols-[0.52fr_1.48fr] md:gap-14">
            <div className="overflow-hidden rounded-sm border border-white/12 bg-[#121418]">
              <img
                src={asset("jorge-hero-clinic.webp")}
                alt="Jorge Dias, psicólogo"
                width={1500}
                height={1875}
                loading="lazy"
                decoding="async"
                className="h-[260px] w-full object-cover object-top md:h-[360px]"
              />
            </div>
            <div>
              <span
                style={editorialSerif}
                className="text-sm italic text-[#d4b46a]"
              >
                Quem escreveu este material
              </span>
              <h2
                style={display}
                className="mt-2 text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] md:text-5xl"
              >
                Jorge Dias · Psicólogo (CRP 08/31462)
              </h2>
              <p className="mt-5 max-w-[650px] text-base leading-[1.7] text-[#f4efe6]/75">
                Atendo há anos pessoas que saíram de relações difíceis,
                confusas ou cheias de controle, mas continuam presas nas mesmas
                perguntas. Condensei neste curso tudo o que mais ajuda no
                consultório quando alguém diz: “eu sei que me fez mal, mas não
                consigo parar de pensar nisso”.
              </p>
              <div className="mt-6 rounded-sm border-l-2 border-[#d4b46a] bg-[#121418] px-5 py-4 text-sm text-[#f4efe6]/70">
                Material de psicoeducação. Não substitui terapia e não dá
                diagnóstico para a outra pessoa.
              </div>
            </div>
          </div>
        </Section>

        {/* ONDA 1 — 5. PRIMEIRO CTA */}
        <Section id="oferta-1" surface="warm">
          <div className="mx-auto grid max-w-[1000px] items-center gap-10 md:grid-cols-[1fr_0.88fr] md:gap-16">
            <div>
              <span
                style={editorialSerif}
                className="text-sm italic text-[#d4b46a]"
              >
                Comece hoje
              </span>
              <h2
                style={display}
                className="mt-2 text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#f4efe6] md:text-5xl"
              >
                Anos de experiência clínica pelo valor de uma única sessão.
              </h2>
              <p className="mt-5 max-w-[520px] text-base leading-[1.7] text-[#f4efe6]/75">
                Em vez de gastar meses procurando respostas soltas na internet,
                você recebe 7 módulos, 27 aulas diretas em texto e mais de 20
                exercícios práticos para consultar sempre que a cabeça voltar no
                mesmo assunto.
              </p>
            </div>
            <OfferCard where="offer_1" />
          </div>
        </Section>

        {/* ONDA 2 — 6. APROFUNDAMENTO: O PROBLEMA */}
        <Section surface="base">
          <div className="mx-auto max-w-[760px]">
            <span
              style={editorialSerif}
              className="text-sm italic text-[#d4b46a]"
            >
              Para quem quer entender mais fundo
            </span>
            <h2
              style={display}
              className="mt-2 text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] md:text-5xl"
            >
              Por que “só bloquear” não resolve quando a cabeça continua
              rodando em círculos?
            </h2>
            <p className="mt-6 text-lg leading-[1.75] text-[#f4efe6]/80">
              É tarde. Você abre uma conversa antiga “só para ver uma data” e,
              meia hora depois, sabe até o horário exato de cada mensagem, mas
              não entendeu nada de novo. O celular continua sendo só um celular,
              e você continua se sentindo mal.
            </p>
            <p className="mt-4 text-lg leading-[1.75] text-[#f4efe6]/80">
              Ficar repetindo a mesma dúvida cansa, mas não fecha a história. O
              que fecha a história é enxergar com clareza o que aconteceu, sem
              precisar virar detetive da vida do outro nem ficar esperando uma
              confissão que talvez nunca chegue.
            </p>
          </div>
        </Section>

        {/* ONDA 2 — 7. O CAMINHO CERTO */}
        <Section surface="elevated">
          <div className="mb-9 max-w-[680px]">
            <span
              style={editorialSerif}
              className="text-sm italic text-[#d4b46a]"
            >
              O caminho certo
            </span>
            <h2
              style={display}
              className="mt-2 text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] md:text-5xl"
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
                className="rounded-sm border border-white/10 bg-[#121418] p-6"
              >
                <span
                  style={display}
                  className="text-3xl font-extrabold text-[#d4b46a]/65"
                >
                  {number}
                </span>
                <h3
                  style={display}
                  className="mb-3 mt-4 text-2xl font-extrabold tracking-[-0.01em] text-[#f4efe6]"
                >
                  {title}
                </h3>
                <p className="mb-0 text-sm leading-[1.65] text-[#f4efe6]/70">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </Section>

        {/* ONDA 2 — 8. AMOSTRA REAL DO CONTEÚDO PAGO */}
        <Section id="amostra" surface="warm">
          <div className="grid items-start gap-8 md:grid-cols-[0.78fr_1.22fr] md:gap-14">
            <div>
              <span
                style={editorialSerif}
                className="text-sm italic text-[#d4b46a]"
              >
                Amostra real
              </span>
              <h2
                style={display}
                className="mt-2 text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] md:text-5xl"
              >
                Leia um trecho antes de decidir.
              </h2>
              <p className="mt-5 text-base leading-[1.65] text-[#f4efe6]/70">
                Veja como as aulas são escritas na prática e um exemplo real de
                exercício que você vai encontrar lá dentro.
              </p>
            </div>

            <div className="overflow-hidden rounded-sm border border-[#d4b46a]/25 bg-[#121418]">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#181b21] px-6 py-3.5 md:px-8">
                <span
                  style={display}
                  className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#d4b46a]"
                >
                  Módulo 0 · Aula 1
                </span>
                <span
                  style={editorialSerif}
                  className="text-sm italic text-[#f4efe6]/55"
                >
                  Como usar este curso
                </span>
              </div>

              <div className="p-6 md:p-8">
                <p className="mb-4 text-[1.02rem] leading-[1.72] text-[#f4efe6]/85">
                  Seria ótimo se existisse um botão capaz de escanear uma
                  relação e imprimir um resultado:{" "}
                  <strong className="font-semibold text-[#f4efe6]">
                    diagnóstico da história, complicada
                  </strong>
                  ; culpa, 43% sua e 57% da outra pessoa; recomendação, bloquear
                  às 14h37.
                </p>
                <p className="mb-6 text-[1.02rem] leading-[1.72] text-[#f4efe6]/85">
                  Infelizmente, relações humanas não vêm com manual de
                  instruções nem luz no painel avisando que uma conversa vai
                  mexer com a sua autoestima pelos próximos três anos.
                </p>

                <blockquote className="my-7 border-l-2 border-[#d4b46a] pl-5">
                  <p
                    style={editorialSerif}
                    className="mb-0 text-xl italic leading-[1.4] text-[#d4b46a]"
                  >
                    “É como ir ao mercado comprar leite e voltar com uma
                    discussão sobre a infância do caixa, três quilos de culpa e
                    nenhum leite.”
                  </p>
                </blockquote>

                <div className="rounded-sm border border-white/10 bg-[#181b21] p-5 md:p-6">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span
                      style={display}
                      className="text-xs font-bold uppercase tracking-[0.1em] text-[#d4b46a]"
                    >
                      Exercício · A autópsia da saudade
                    </span>
                    <span className="rounded-sm border border-white/10 bg-[#121418] px-2.5 py-0.5 text-[11px] font-medium text-[#f4efe6]/60">
                      Módulo 1 · Aula 3
                    </span>
                  </div>
                  <p className="mb-3 text-sm leading-[1.55] text-[#f4efe6]/70">
                    Escolha um momento em que bateu saudade e complete:
                  </p>
                  <ul className="mb-0 space-y-2 pl-0 text-sm leading-[1.5] text-[#f4efe6]/85">
                    {[
                      "Naquele momento eu estava...",
                      "O que eu queria receber era...",
                      "A parte da relação que apareceu na memória foi...",
                      "O que ficou fora dessa memória foi...",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex list-none items-center gap-2.5 rounded-sm border border-white/5 bg-[#121418] px-3.5 py-2.5"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4b46a]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mb-0 mt-5 text-sm leading-[1.6] text-[#f4efe6]/60">
                  Todas as 27 aulas seguem essa mesma linha: explicação simples,
                  cenas do dia a dia e um exercício prático para aplicar no seu
                  ritmo.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* ONDA 2 — 9. SEGUNDO CTA FINAL */}
        <Section id="oferta-final" surface="elevated">
          <div className="mx-auto grid max-w-[1000px] items-center gap-10 md:grid-cols-[1fr_0.88fr] md:gap-16">
            <div>
              <span
                style={editorialSerif}
                className="text-sm italic text-[#d4b46a]"
              >
                Pronto para começar?
              </span>
              <h2
                style={display}
                className="mt-2 text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#f4efe6] md:text-5xl"
              >
                Comece a organizar essa história hoje.
              </h2>
              <ul className="mt-7 space-y-3 pl-0 text-base text-[#f4efe6]/80">
                {[
                  "7 módulos e 27 aulas 100% em texto para ler no celular",
                  "Cerca de 6 horas de leitura e prática",
                  "Mais de 20 fichas e exercícios práticos",
                  "Pix e cartão liberam na hora pela Eduzz",
                  "7 dias de garantia",
                ].map((item) => (
                  <li key={item} className="flex list-none gap-3">
                    <span className="text-[#d4b46a]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7 rounded-sm border border-white/10 bg-[#121418] px-5 py-4 text-sm leading-[1.55] text-[#f4efe6]/70">
                <strong className="text-[#f4efe6]">Não é para você se:</strong>{" "}
                você procura uma fórmula para fazer o ex voltar ou um
                diagnóstico da outra pessoa.
              </div>
            </div>
            <OfferCard where="offer_final" />
          </div>
        </Section>

        {/* FAQ */}
        <Section surface="base">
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
                  className="rounded-sm border border-white/10 bg-[#181b21] p-5"
                >
                  <summary
                    style={display}
                    className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-[#f4efe6]"
                  >
                    {question}
                    <span className="text-xl text-[#d4b46a]">+</span>
                  </summary>
                  <p className="mb-0 mt-4 border-t border-white/10 pt-4 text-sm leading-[1.6] text-[#f4efe6]/65">
                    {answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </Section>

        <section className="border-t border-[#d4b46a]/25 bg-[#1b1713] px-5 py-9">
          <div className="mx-auto max-w-[1080px] text-sm leading-[1.65] text-[#f4efe6]/75">
            <p
              style={display}
              className="mb-2 text-base font-bold text-[#d4b46a]"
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

      <footer className="border-t border-white/10 bg-[#121418] px-5 py-8 text-center text-xs leading-[1.6] text-[#f4efe6]/50">
        <p className="mb-1 font-bold text-[#f4efe6]">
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
