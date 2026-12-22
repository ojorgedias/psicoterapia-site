import { useEffect, useState, type ReactNode } from "react";
import { Link } from "wouter";

/* ------------------------------------------------------------------ */
/* CONFIGURAÇÃO — preencha quando tiver os dados                       */
/* ------------------------------------------------------------------ */
const CHECKOUT_URL = ""; // URL do checkout da Eduzz. Vazio = CTA em modo de pré-lançamento
const VIDEO_EMBED_URL = ""; // ex.: "https://www.youtube.com/embed/XXXX". Vazio = bloco oculto
const PHOTO_COUCH = "jorge-divan-banner-clean.webp"; // imagem disponível em client/public
const GTM_ID = ""; // ex.: "GTM-XXXXXXX" — prefira centralizar Ads/Analytics no GTM
const GOOGLE_ADS_ID = ""; // ex.: "AW-XXXXXXXXXX" — use apenas se não for configurado pelo GTM
const SITE_URL =
  "https://www.psicoterapeutajorgedias.online/superar-uma-relacao"; // URL pública canônica

// Preencha somente com depoimentos reais, autorizados e, se necessário, anonimizados.
const TESTIMONIALS: { text: string; name: string }[] = [];

const base = (import.meta as any).env?.BASE_URL ?? "/";
const asset = (file: string) => `${base}${file}`;

const INK = "text-[#1b2440]";
const HEAD = { fontFamily: '"Bricolage Grotesque", system-ui, sans-serif' };
const BODY = { fontFamily: '"Source Serif 4", Georgia, serif' };

/* ------------------------------------------------------------------ */
/* CONTEÚDO                                                            */
/* ------------------------------------------------------------------ */
const facts = [
  "27 aulas em texto",
  "cerca de 6 horas de conteúdo",
  "mais de 20 fichas e exercícios",
  "acesso após confirmação",
];

const modules: [string, string, string[]][] = [
  [
    "Comece aqui",
    "2 aulas · 15 min",
    [
      "Como usar o curso com segurança e o que ele não é",
      "Quando a reflexão deve esperar (e para quem procurar)",
    ],
  ],
  [
    "Sei que essa relação me faz mal. Por que ainda penso nela?",
    "4 aulas · 36 min",
    [
      "Pensar na relação não é o mesmo que querer voltar",
      "Contato necessário (filhos, trabalho, família) não é intimidade",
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
      "Carinho que vai e volta: o vai e vem entre proximidade e distância",
      "Quando o alívio parece amor",
      "Discordar não é invalidar: como reconhecer um padrão de invalidação",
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
      "Rótulos, comportamentos e os limites do diagnóstico",
      "Segurança e próximos passos",
    ],
  ],
  [
    "O que ainda falta entrar nessa história",
    "4 aulas · 45 min",
    [
      "Compreender sem justificar",
      "O que você esperava encontrar",
      "Como observar os próprios comportamentos sem se condenar",
      "O que é responsabilidade sua hoje",
    ],
  ],
  [
    "Encerrar não é descobrir tudo sobre o outro",
    "4 aulas · 54 min",
    [
      "O fim da relação não depende de confissão",
      "Elaborar é diferente de ruminar",
      "Como construir a sua própria régua",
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
    "Não, e eu não quero que substitua. É um curso de psicoeducação. Algumas perguntas rendem mais dentro de um processo terapêutico, e eu aviso quais.",
  ],
  [
    "Serve se eu ainda estou na relação?",
    "Serve, desde que não haja ameaça, violência, perseguição ou medo de retaliação. Se houver, a prioridade é a sua segurança, e o Módulo 0 explica como agir.",
  ],
  [
    "Fui eu quem terminou. Serve?",
    "Serve. Quem termina também carrega a relação na cabeça, muitas vezes com mais culpa.",
  ],
  [
    "É um teste para saber se meu ex é narcisista?",
    "Não. Ninguém diagnostica outra pessoa lendo um texto, nem eu. Eu ensino a observar comportamentos e efeitos, o que costuma ajudar mais do que um rótulo.",
  ],
  [
    "Serve só para relação amorosa?",
    "O foco é a relação amorosa, mas os conceitos também ajudam em vínculos familiares e de trabalho, e há exemplos desses contextos. Vale para qualquer pessoa, em relações com qualquer gênero.",
  ],
  [
    "Quanto tempo leva?",
    "São 27 aulas, de 5 a 30 minutos cada, cerca de 6 horas somando leitura e exercícios. Dá para fazer aos poucos, no seu ritmo.",
  ],
  [
    "Preciso fazer todos os exercícios?",
    "Não. São convites, e eu digo quando é melhor pular ou pausar. Você escolhe o que fazer.",
  ],
  [
    "Como eu acesso?",
    "Depois da confirmação do pagamento, você recebe as orientações de acesso à área de membros da AlpaClass, pelo celular ou computador. O prazo pode variar conforme o meio de pagamento.",
  ],
  [
    "E se eu não gostar?",
    "Você tem 7 dias para conhecer o material. Se decidir que ele não é adequado para você, solicite o reembolso pelos canais e dentro das condições informadas pela Eduzz.",
  ],
  [
    "Pode mexer com emoções difíceis?",
    "Pode. Vá no seu ritmo, pare quando precisar e, se algo desorganizar, procure um profissional de confiança.",
  ],
];

function Checks({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mb-6 space-y-3 pl-0">
      {items.map((t, i) => (
        <li
          key={i}
          className="flex list-none gap-3 text-[1.05rem] leading-[1.6]"
        >
          <span aria-hidden className="mt-0.5 font-bold text-[#2d4fe0]">
            ✓
          </span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* RASTREAMENTO (só ativa se os IDs forem preenchidos)                 */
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
      "Curso psicoeducativo com 27 aulas e exercícios para compreender saudade, culpa, ruminação, controle, responsabilidade e encerramento após uma relação difícil."
    );
    // Se esta for uma página exclusiva de campanha e não quiser indexação, altere para noindex.
    setMeta("robots", "index, follow");

    if (SITE_URL) {
      let canonical = document.querySelector(
        'link[rel="canonical"]'
      ) as HTMLLinkElement | null;
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
      }
      canonical.href = SITE_URL;
    }

    setPropertyMeta(
      "og:title",
      "Afinal, o que significa “superar” uma relação?"
    );
    setPropertyMeta(
      "og:description",
      "Um curso psicoeducativo para compreender por que uma relação continua ocupando espaço na mente."
    );
    setPropertyMeta("og:type", "website");
    if (SITE_URL) setPropertyMeta("og:url", SITE_URL);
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
      offers: {
        "@type": "Offer",
        price: "130",
        priceCurrency: "BRL",
        availability: "https://schema.org/InStock",
      },
      ...(SITE_URL ? { url: SITE_URL } : {}),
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
  const cls = `inline-flex w-full items-center justify-center rounded-xl px-7 py-4 text-center text-base font-bold leading-tight transition focus:outline-none focus-visible:ring-4 focus-visible:ring-[#ffe066] sm:w-auto ${className}`;
  if (!CHECKOUT_URL) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        style={HEAD}
        className={`${cls} cursor-not-allowed bg-[#1b2440]/15 text-[#1b2440]/55`}
      >
        Disponível em breve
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
      className={`${cls} bg-[#2d4fe0] text-white shadow-[0_6px_0_#16286f] hover:translate-y-[2px] hover:shadow-[0_4px_0_#16286f]`}
    >
      {label}
    </a>
  );
}

function Note() {
  return (
    <p className="mt-4 text-sm text-[#1b2440]/65">
      Acesso após a confirmação do pagamento · garantia de 7 dias · pagamento
      seguro pela Eduzz
    </p>
  );
}

function Block({
  children,
  tone = "paper",
  id,
}: {
  children: ReactNode;
  tone?: "paper" | "white" | "ink";
  id?: string;
}) {
  const bg =
    tone === "ink"
      ? "bg-[#1b2440] text-[#f4f7fb]"
      : tone === "white"
        ? "bg-white"
        : "bg-[#f4f7fb]";
  return (
    <section id={id} className={`${bg} px-5 py-14 md:py-20`}>
      <div className="mx-auto max-w-[760px]">{children}</div>
    </section>
  );
}

function H2({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <h2
      style={HEAD}
      className={`mb-6 mt-0 text-[1.8rem] font-extrabold leading-[1.1] tracking-tight md:text-[2.4rem] ${light ? "text-white" : INK}`}
    >
      {children}
    </h2>
  );
}

function P({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`mb-5 text-[1.075rem] leading-[1.75] md:text-[1.15rem] ${light ? "text-[#f4f7fb]/90" : "text-[#1b2440]/90"}`}
    >
      {children}
    </p>
  );
}

function Mark({ children }: { children: ReactNode }) {
  return (
    <mark className="bg-[linear-gradient(transparent_58%,#ffe066_58%)] px-0.5 text-inherit">
      {children}
    </mark>
  );
}

/* ------------------------------------------------------------------ */
/* PÁGINA                                                              */
/* ------------------------------------------------------------------ */
export default function SalesLetter() {
  useSetup();
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBar(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      style={BODY}
      className={`min-h-screen bg-[#f4f7fb] pb-24 ${INK} selection:bg-[#ffe066]`}
    >
      {/* TOPO */}
      <header className="border-b border-[#1b2440]/10 bg-[#f4f7fb] px-5 py-4">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-4">
          <p style={HEAD} className="mb-0 text-sm font-bold">
            Jorge Dias{" "}
            <span className="font-medium opacity-60">· Psicólogo</span>
          </p>
          <nav
            aria-label="Navegação da página"
            className="hidden items-center gap-5 text-sm font-semibold md:flex"
          >
            <a href="#curso" className="transition-opacity hover:opacity-65">
              O curso
            </a>
            <a href="#oferta" className="transition-opacity hover:opacity-65">
              Investimento
            </a>
            <a
              href="#oferta"
              className="rounded-lg bg-[#1b2440] px-4 py-2 text-white transition-transform hover:-translate-y-0.5"
            >
              Ver investimento
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="overflow-hidden px-5 pb-16 pt-10 md:pb-24 md:pt-16">
          <div className="mx-auto grid max-w-[1180px] items-center gap-10 md:grid-cols-[1.02fr_0.98fr] md:gap-14">
            <div>
              <p
                style={HEAD}
                className="mb-3 text-sm font-bold uppercase tracking-[0.14em] text-[#2d4fe0]"
              >
                Curso psicoeducativo · 27 aulas · Jorge Dias
              </p>
              <h1
                style={HEAD}
                className="mb-6 mt-0 text-[2.45rem] font-extrabold leading-[1.03] tracking-tight text-[#1b2440] md:text-[4.35rem]"
              >
                Entenda por que essa relação ainda ocupa espaço na sua cabeça.
              </h1>
              <p className="mb-6 max-w-[650px] text-[1.15rem] leading-[1.6] text-[#1b2440]/80 md:text-[1.3rem]">
                Em{" "}
                <strong>Afinal, o que significa “superar” uma relação?</strong>,
                eu mostro o que pode prender você a uma relação que fez mal — ou
                ainda faz — e como <strong>elaborar isso no seu ritmo</strong>,
                sem esperar desculpa ou explicação de ninguém.
              </p>
              <ul className="mb-6 flex flex-wrap gap-2 pl-0">
                {facts.map(f => (
                  <li
                    key={f}
                    className="list-none rounded-full border border-[#1b2440]/25 bg-white px-3 py-1.5 text-sm font-semibold"
                  >
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#1b2440]/70">
                <strong className="text-base text-[#1b2440]">
                  Curso completo: R$ 130
                </strong>
                <span>·</span>
                <span>7 dias de garantia</span>
                <span>·</span>
                <span>Pagamento seguro pela Eduzz</span>
              </div>
              {VIDEO_EMBED_URL && (
                <div className="mb-7 aspect-video max-w-[680px] overflow-hidden rounded-2xl bg-[#1b2440] shadow-xl">
                  <iframe
                    src={VIDEO_EMBED_URL}
                    title="Apresentação do curso"
                    className="h-full w-full"
                    allow="accelerometer; encrypted-media; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              )}
              <Cta where="hero" label="Quero acessar o curso" />
              <Note />
              <div className="mt-8 flex items-center gap-3 border-t border-[#1b2440]/15 pt-5">
                <img
                  src={asset("jorge-hero-clinic-circle.webp")}
                  alt="Jorge Dias, psicólogo"
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <p className="mb-0 text-sm leading-snug">
                  <strong>Eu sou Jorge Dias</strong>, psicólogo (CRP 08/31462).
                  <br />
                  <span className="text-[#1b2440]/65">
                    Mais de 4.000 atendimentos, com foco em relações difíceis,
                    padrões de controle e sofrimento relacional.
                  </span>
                </p>
              </div>
            </div>
            <div className="relative order-first md:order-last">
              <div
                className="absolute -inset-4 -z-10 rounded-[2rem] bg-[#ffe066]/55 blur-2xl"
                aria-hidden
              />
              <picture>
                <source
                  media="(max-width: 767px)"
                  srcSet={asset("jorge-banner-frontal-mobile.webp")}
                />
                <img
                  src={asset("jorge-banner-frontal.webp")}
                  alt="Jorge Dias, psicólogo, em seu consultório"
                  width={1800}
                  height={1012}
                  fetchPriority="high"
                  decoding="async"
                  className="h-[360px] w-full rounded-[1.5rem] object-cover object-[52%_25%] shadow-2xl md:h-[590px]"
                />
              </picture>
              <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/50 bg-white/90 p-4 shadow-lg backdrop-blur md:bottom-6 md:left-6 md:right-6">
                <p
                  style={HEAD}
                  className="mb-1 text-sm font-bold text-[#2d4fe0]"
                >
                  A proposta do curso
                </p>
                <p className="mb-0 text-sm leading-[1.45] text-[#1b2440]/80">
                  Trocar a pergunta “por que ainda penso nisso?” por perguntas
                  que ajudam você a se mover.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* IDENTIFICAÇÃO */}
        <Block tone="white">
          <H2>Já faz um tempo. E mesmo assim:</H2>
          <ul className="mb-7 space-y-3 pl-0">
            {[
              "você abre uma conversa antiga “só pra ver uma coisa”;",
              "ensaia no chuveiro a resposta perfeita que nunca vai dar;",
              "sente raiva de manhã e saudade à noite, e às vezes as duas juntas;",
              "se pergunta se o problema era a relação ou era você.",
            ].map(t => (
              <li
                key={t}
                className="list-none border-l-4 border-[#ffe066] pl-4 text-[1.075rem] leading-[1.65] md:text-[1.15rem]"
              >
                {t}
              </li>
            ))}
          </ul>
          <P>
            Aí alguém, com a melhor das intenções, diz:{" "}
            <em>“Você precisa superar.”</em> Como se superar fosse apertar um
            botão. Como se a cabeça tivesse a função “excluir contato” (spoiler:
            não tem).
          </P>
          <P>
            Eu escuto isso quase toda semana no consultório. E a primeira coisa
            que digo é: <Mark>não tem nada de errado com você.</Mark> O que
            existe é uma explicação, e ela é bem menos dramática do que parece.
          </P>
        </Block>

        {/* MECANISMO */}
        <Block>
          <H2>A relação virou uma aba que não termina de carregar</H2>
          <div className="mb-8 border-b border-[#1b2440]/25">
            <div className="flex w-fit max-w-full items-center gap-3 rounded-t-xl border border-b-0 border-[#1b2440]/25 bg-white px-4 py-3">
              <span
                aria-hidden
                className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-[#2d4fe0] border-t-transparent motion-reduce:animate-none"
              />
              <span className="truncate text-sm">
                o_que_aconteceu_de_verdade — carregando…
              </span>
              <span aria-hidden className="text-[#1b2440]/40">
                ×
              </span>
            </div>
          </div>
          <P>
            Você já fechou a janela: bloqueou, mudou a rotina, seguiu em frente.
            Mas ficou uma aba aberta, com aquele ícone girando.
          </P>
          <P>
            Na minha experiência clínica, o que mantém essa aba aberta quase
            nunca é só saudade. É <strong>pergunta sem resposta</strong>: qual
            das duas versões era a verdadeira? Eu exagerei? Será que um dia essa
            pessoa vai reconhecer o que fez? Enquanto a história não fecha, a
            cabeça continua clicando em “recarregar”.
          </P>
          <P>
            Por isso “esquece” não funciona: ninguém esquece o que ainda está
            investigando. E por isso este curso não ensina a apagar ninguém. Eu
            te mostro como <Mark>investigar direito</Mark> o que está dentro
            dessa aba, a partir de perguntas que também aparecem no consultório,
            sem transformar o curso em terapia.
          </P>
        </Block>

        {/* O QUE VOCÊ LEVA */}
        <Block tone="white">
          <H2>O que você leva deste curso</H2>
          <Checks
            items={[
              <>
                <strong>Descobrir de que você sente falta:</strong> da pessoa,
                da rotina, do futuro que imaginou ou de quem você era na
                relação.
              </>,
              <>
                <strong>
                  Separar o que é conflito, desgaste, controle, invalidação,
                  abuso e risco,
                </strong>{" "}
                com um mapa de observação (sem diagnosticar ninguém).
              </>,
              <>
                <strong>Reconhecer o que te machucou</strong> sem precisar ser
                perfeito e sem reduzir tudo a vilão e vítima.
              </>,
              <>
                <strong>Olhar a sua parte sem se culpar:</strong> a
                responsabilidade do outro, a sua naquela época e a sua hoje.
              </>,
              <>
                <strong>Diferenciar elaborar de ruminar,</strong> e perceber
                quando o pensamento avançou ou só deu mais uma volta.
              </>,
              <>
                <strong>Fechar a história sem confissão:</strong> sem esperar
                desculpa nem explicação, inclusive quando ainda existe contato
                por causa de filhos, trabalho ou família.
              </>,
            ]}
          />
          <Cta where="levar" label="Quero começar no meu ritmo" />
          <Note />
        </Block>

        {/* CURSO POR DENTRO */}
        <Block id="curso">
          <H2>O curso por dentro: 7 módulos, 27 aulas</H2>
          <P>
            Em todas as aulas eu faço a mesma coisa: explico o conceito de forma
            direta, mostro uma cena do dia a dia, proponho{" "}
            <strong>um exercício curto</strong> e deixo uma{" "}
            <strong>ficha para você preencher</strong>.
          </P>
          <div className="mb-8 space-y-3">
            {modules.map(([title, meta, items], i) => (
              <details
                key={title}
                open={i === 1}
                className="group rounded-xl border border-[#1b2440]/15 bg-white p-4"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                  <span>
                    <span
                      style={HEAD}
                      className="block text-[0.8rem] font-bold uppercase tracking-wide text-[#2d4fe0]"
                    >
                      Módulo {i} · {meta}
                    </span>
                    <span
                      style={HEAD}
                      className="block text-[1.05rem] font-bold leading-snug"
                    >
                      {title}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="text-2xl font-light text-[#2d4fe0] transition-transform group-open:rotate-45 motion-reduce:transition-none"
                  >
                    +
                  </span>
                </summary>
                <ul className="mb-0 mt-3 space-y-1.5 border-t border-[#1b2440]/10 pt-3 pl-0 text-[0.98rem] leading-[1.55]">
                  {items.map(t => (
                    <li key={t} className="flex list-none gap-2">
                      <span aria-hidden className="text-[#2d4fe0]">
                        ›
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
          <Cta where="modulos" label="Quero acessar as 27 aulas" />
          <Note />
        </Block>

        {/* AMOSTRA GRÁTIS */}
        <Block tone="white">
          <H2>Amostra grátis: leia um trecho da primeira aula</H2>
          <div className="mb-6 overflow-hidden rounded-xl border-2 border-[#1b2440]">
            <div
              style={HEAD}
              className="bg-[#1b2440] px-5 py-3 text-sm font-bold text-white"
            >
              Módulo 1 · Aula 1 · 8 min — Pensar na relação não significa querer
              voltar
            </div>
            <div className="space-y-4 p-5 text-[1.05rem] leading-[1.75]">
              <p className="mb-0">
                Não conseguir esquecer não é o mesmo que querer retomar.
                Conselhos como “corte o contato”, “ocupe a cabeça” ou “siga em
                frente” podem ajudar em algumas situações. Mas talvez não
                respondam às dúvidas que continuam abertas:{" "}
                <strong>
                  por que a pessoa mudou? Por que os momentos bons pareciam tão
                  verdadeiros? Por que você ficou? Por que ainda sente falta?
                </strong>
              </p>
              <p className="mb-0">
                Pense em Ana. Numa noite depois do término, sentada à mesa da
                cozinha, ela abre uma conversa antiga no celular. Lê uma
                mensagem carinhosa do começo do relacionamento e, logo abaixo,
                encontra uma troca mais recente.
              </p>
              <p className="mb-0">
                Ana sente o peito apertar. Não está planejando voltar; tenta
                entender como aquelas duas imagens cabem na mesma história: a
                pessoa carinhosa do início e a pessoa distante dos últimos
                meses.{" "}
                <em>
                  A cabeça dela parece organizar uma reunião para a qual ninguém
                  trouxe a pauta, mas todos têm uma opinião.
                </em>
              </p>
              <div className="rounded-lg bg-[#fff6d6] p-4 text-[1rem]">
                <p style={HEAD} className="mb-2 font-bold">
                  Exercício da aula (escolha uma pergunta)
                </p>
                <ol className="mb-0 list-decimal space-y-1 pl-5">
                  <li>O que exatamente continuo tentando esquecer?</li>
                  <li>O que gostaria que a outra pessoa reconhecesse?</li>
                  <li>
                    Quero essa pessoa de volta ou quero compreender o que
                    aconteceu?
                  </li>
                  <li>Que parte da história evito lembrar?</li>
                  <li>O que talvez nunca consiga obter da outra pessoa?</li>
                </ol>
              </div>
              <p className="mb-0 text-sm text-[#1b2440]/65">
                A cena de Ana é composta, criada para fins educativos. Não é uma
                paciente real.
              </p>
            </div>
          </div>
          <P>
            É assim em todas as aulas: sem jargão, com cenas que você reconhece
            e exercícios que você faz quando quiser,{" "}
            <strong>sem cobrar uma conclusão</strong>.
          </P>
        </Block>

        {/* CURSO, NÃO TERAPIA */}
        <Block>
          <H2>Um curso, não uma terapia (e por que isso é bom)</H2>
          {PHOTO_COUCH && (
            <img
              src={asset(PHOTO_COUCH)}
              alt="Jorge Dias no divã do consultório, olhando pela janela"
              loading="lazy"
              decoding="async"
              width={1800}
              height={1012}
              className="mb-6 aspect-video h-auto w-full rounded-xl object-cover md:h-72"
            />
          )}
          <P>
            O ser humano e a psicoterapia são complexos demais para caber
            inteiros em um curso, e eu não vou fingir o contrário. O que fiz foi
            pegar <strong>um único assunto</strong>, a relação que não sai da
            cabeça, e organizar perguntas, cuidados e exercícios em uma
            sequência que faça sentido.
          </P>
          <P>
            Este é um percurso psicoeducativo, não uma terapia e não uma
            promessa de resultado clínico. Se você já faz terapia, pode levar as
            fichas para a sessão. Se não faz, terá um ponto de partida
            estruturado para refletir com mais clareza.
          </P>
        </Block>

        {/* AUTOR */}
        <Block tone="white">
          <picture>
            <img
              src={asset("ImagemJorge2-profissional.webp")}
              alt="Jorge Dias, psicólogo, sentado no divã do consultório"
              width={1100}
              height={1650}
              loading="lazy"
              decoding="async"
              className="mb-6 h-60 w-full rounded-xl object-cover object-[72%_70%] md:h-72"
            />
          </picture>
          <H2>Quem está por trás do curso</H2>
          <P>
            Eu sou Jorge Dias, psicólogo (CRP 08/31462), formado pela UEL em
            2019. Atendo desde 2022, com foco em relações difíceis, padrões de
            controle e sofrimento relacional, e já passei de 4.000 atendimentos.
            Tenho pós-graduação em Neuropsicologia, Existencialismo
            fenomenológico e Transtornos de personalidade.
          </P>
          <P>
            Quase toda semana alguém me faz a mesma pergunta: “eu sei que me fez
            mal, então por que não consigo parar de pensar?”. Criei este curso
            para responder com calma, do jeito mais honesto que eu consegui.
          </P>
        </Block>

        {/* PARA QUEM */}
        <Block>
          <H2>Este curso é para você se...</H2>
          <Checks items={forWho} />
          <P>
            <strong>Não é para quem</strong> está em crise aguda, sofrendo
            ameaça ou violência: nesses casos, a sua segurança vem antes (os
            contatos estão no fim da página). Também não é teste de narcisismo,
            não diagnostica ninguém e não substitui psicoterapia.
          </P>
        </Block>

        {/* OFERTA */}
        <Block tone="ink" id="oferta">
          <H2 light>Quanto custa</H2>
          <P light>
            Uma sessão individual e este curso são experiências diferentes. A
            sessão é adaptada à história de uma pessoa; o curso é um percurso
            psicoeducativo estruturado, com 27 aulas, exercícios e cerca de 6
            horas de conteúdo para acessar no seu ritmo.
          </P>
          <div className="mb-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-white/25 p-4">
              <p
                style={HEAD}
                className="mb-2 mt-0 text-sm font-bold text-[#ffe066]"
              >
                No consultório
              </p>
              <p className="mb-0 text-[0.98rem] leading-[1.55] text-[#f4f7fb]/85">
                Um encontro individual de 50 minutos, adaptado à história e às
                necessidades daquela pessoa.
              </p>
            </div>
            <div className="rounded-xl bg-[#2d4fe0] p-4">
              <p
                style={HEAD}
                className="mb-2 mt-0 text-sm font-bold text-[#ffe066]"
              >
                Neste curso
              </p>
              <p className="mb-0 text-[0.98rem] leading-[1.55] text-white">
                Um percurso psicoeducativo com cerca de 6 horas de aulas e
                exercícios, R$ 130 uma vez.
              </p>
            </div>
          </div>
          <div className="mb-6 rounded-2xl bg-white p-6 text-[#1b2440]">
            <p style={HEAD} className="mb-1 mt-0 text-5xl font-extrabold">
              R$ 130
            </p>
            <p className="mb-5 text-sm text-[#1b2440]/70">
              à vista ou parcelado, nas condições do checkout da Eduzz
            </p>
            <Checks
              items={[
                "7 módulos e 27 aulas em texto",
                "Mais de 20 fichas, quadros e exercícios de reflexão",
                "Mapa para observar conflito, controle e risco",
                "Orientações de segurança e contatos de apoio",
                "Acesso pela AlpaClass após a confirmação do pagamento",
                "Garantia de 7 dias pela Eduzz",
              ]}
            />
            <Cta where="oferta" label="Quero meu acesso por R$ 130" />
            <Note />
          </div>
          <div className="rounded-xl border-2 border-dashed border-[#ffe066] p-4">
            <p style={HEAD} className="mb-1 mt-0 font-bold text-[#ffe066]">
              Garantia de 7 dias
            </p>
            <p className="mb-0 text-[0.98rem] leading-[1.6] text-[#f4f7fb]/90">
              Você tem 7 dias para conhecer o material. Se ele não for adequado
              para você, solicite o reembolso pelos canais e dentro das
              condições informadas pela Eduzz.
            </p>
          </div>
        </Block>

        {TESTIMONIALS.length > 0 && (
          <Block tone="white">
            <H2>O que leitores dizem</H2>
            {TESTIMONIALS.map(t => (
              <figure
                key={t.name}
                className="mb-5 ml-0 rounded-xl bg-[#f4f7fb] p-5"
              >
                <blockquote className="m-0 text-[1.05rem] leading-[1.65]">
                  “{t.text}”
                </blockquote>
                <figcaption className="mt-3 text-sm font-bold">
                  {t.name}
                </figcaption>
              </figure>
            ))}
          </Block>
        )}

        {/* FAQ */}
        <Block>
          <H2>Perguntas frequentes</H2>
          <div className="space-y-3">
            {faqs.map(([q, a]) => (
              <details
                key={q}
                className="group rounded-xl border border-[#1b2440]/15 bg-white p-4"
              >
                <summary
                  style={HEAD}
                  className="flex cursor-pointer list-none items-center justify-between gap-4 text-[1.02rem] font-bold leading-snug"
                >
                  {q}
                  <span
                    aria-hidden
                    className="text-2xl font-light text-[#2d4fe0] transition-transform group-open:rotate-45 motion-reduce:transition-none"
                  >
                    +
                  </span>
                </summary>
                <p className="mb-0 mt-3 text-[1rem] leading-[1.65] text-[#1b2440]/80">
                  {a}
                </p>
              </details>
            ))}
          </div>
        </Block>

        {/* FECHAMENTO */}
        <Block tone="white">
          <H2>Lembra da aba que não para de carregar?</H2>
          <P>
            Eu não prometo que você vai parar de pensar nessa relação de um dia
            para o outro. O que eu posso fazer é te mostrar, aula por aula, o
            que está lá dentro e o que fazer com isso.
          </P>
          <P>
            Superar talvez não seja apagar uma pessoa da memória. Talvez seja{" "}
            <Mark>conseguir lembrar sem se abandonar no caminho.</Mark>
          </P>
          <Cta where="fechamento" label="Quero começar minha elaboração" />
          <Note />
          <p className="mt-8 text-[1rem] leading-[1.65] text-[#1b2440]/80">
            <strong>P.S.</strong> Você não precisa terminar o curso dizendo
            “agora entendi tudo”. A ideia é trocar as perguntas que te prendem
            por perguntas que te movem. E se não fizer sentido, você tem 7 dias
            de garantia.
          </p>
        </Block>

        {/* SEGURANÇA */}
        <section className="bg-[#fff6d6] px-5 py-10">
          <div className="mx-auto max-w-[680px] text-[0.98rem] leading-[1.65]">
            <h2
              style={HEAD}
              className="mb-3 mt-0 text-lg font-bold text-[#1b2440]"
            >
              Se existe risco, a sua segurança vem primeiro
            </h2>
            <p className="mb-3">
              Se há ameaça, perseguição, violência, controle financeiro,
              isolamento, monitoramento ou medo de retaliação, você não precisa
              entender a relação inteira antes de pedir ajuda. Não use este
              curso para confrontar alguém que ameaça você.
            </p>
            <p className="mb-0">
              <strong>Ligue 180</strong> (violência contra a mulher) ·{" "}
              <strong>190</strong> (emergência) · <strong>CVV 188</strong>{" "}
              (apoio emocional, 24h).
            </p>
          </div>
        </section>
      </main>

      {/* RODAPÉ */}
      <footer className="px-5 py-8 text-center text-xs leading-relaxed text-[#1b2440]/70">
        <p className="mb-1 font-bold">Jorge Dias · Psicólogo · CRP 08/31462</p>
        <p className="mb-3">
          Material psicoeducativo. Não substitui psicoterapia, avaliação
          psicológica ou atendimento em situações de risco.
        </p>
        <p className="mb-0 space-x-4">
          <Link href="/politica-privacidade">Privacidade</Link>
          <Link href="/termos-uso">Termos</Link>
        </p>
      </footer>

      {/* BARRA FIXA MOBILE */}
      <div
        className={`fixed inset-x-0 bottom-0 z-50 border-t border-[#1b2440]/15 bg-white/95 px-4 py-3 backdrop-blur transition-transform duration-300 motion-reduce:transition-none md:hidden ${showBar ? "translate-y-0" : "translate-y-full"}`}
      >
        <div className="flex items-center gap-3">
          <div className="shrink-0">
            <p style={HEAD} className="mb-0 text-lg font-extrabold">
              R$ 130
            </p>
            <p className="mb-0 text-[0.65rem] leading-none text-[#1b2440]/65">
              7 dias de garantia
            </p>
          </div>
          <Cta
            where="barra_fixa"
            label="Começar agora"
            className="!py-3 !text-sm"
          />
        </div>
      </div>
    </div>
  );
}
