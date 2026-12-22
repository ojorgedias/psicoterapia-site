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
const sans = {
  fontFamily: '"Bricolage Grotesque", Inter, system-ui, sans-serif',
};

const modules = [
  [
    "01",
    "Por que ainda penso nessa relação?",
    "Pensar não é o mesmo que querer voltar.",
  ],
  [
    "02",
    "O lugar que o outro ocupa",
    "Quando a relação vira medida do seu valor.",
  ],
  [
    "03",
    "Quando tudo fica difícil de entender",
    "Carinho, distância, invalidação, limites e controle.",
  ],
  [
    "04",
    "Compreender sem justificar",
    "Reconhecer o dano sem precisar transformar tudo em vilão e vítima.",
  ],
  [
    "05",
    "A sua parte sem se destruir",
    "Responsabilidade não é o mesmo que culpa.",
  ],
  [
    "06",
    "O que ainda falta nessa história",
    "O que você esperava encontrar e talvez nunca receba.",
  ],
  ["07", "Encerrar sem uma confissão", "Elaborar é diferente de ruminar."],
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
    "Após a confirmação do pagamento, você recebe por e-mail as orientações para acessar o material completo e os exercícios na área de membros da Eduzz.",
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
      "Um curso psicoeducativo 100% em texto para entender por que uma relação continua ocupando espaço na sua cabeça e começar a elaborar essa história."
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
      "Não conseguir esquecer não significa que você quer voltar",
      true
    );
    meta(
      "og:description",
      "Um curso psicoeducativo 100% em texto para entender o que ainda mantém uma relação ativa dentro da sua cabeça.",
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
        "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=Inter:wght@400;500;600;700&display=swap";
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
    const onScroll = () => setShowBar(window.scrollY > 720);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      style={{ fontFamily: "Inter, system-ui, sans-serif" }}
      className="min-h-screen bg-[#fffdf8] pb-20 text-[#24262b] selection:bg-[#e7c66a]"
    >
      <header className="border-b border-[#24262b]/10 bg-[#fffdf8] px-5 py-4">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between">
          <span style={sans} className="text-sm font-bold tracking-[-0.02em]">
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
        {/* HERO: UMA PROMESSA, UM CAMINHO, UMA AÇÃO */}
        <section className="bg-[#f4eee3] px-5 pb-14 pt-10 md:pb-20 md:pt-16">
          <div className="mx-auto grid max-w-[1180px] items-center gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#e7c66a]/40 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#6e3b2c]">
                Curso online · 7 módulos · 27 aulas
              </div>
              <h1
                style={sans}
                className="mb-5 max-w-[720px] text-[2.8rem] font-extrabold leading-[0.98] tracking-[-0.055em] md:text-[5.4rem]"
              >
                Não conseguir esquecer não significa que você quer voltar.
              </h1>
              <p className="mb-7 max-w-[650px] text-lg leading-[1.5] text-[#24262b]/75 md:text-xl">
                Às vezes, você só está tentando entender uma história que
                terminou por fora, mas continua aberta por dentro.
              </p>
              <div className="mb-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-[#24262b]/70">
                <span>100% em texto</span>
                <span>·</span>
                <span>cerca de 6 horas</span>
                <span>·</span>
                <span>R$ 130</span>
              </div>
              <CTA where="hero" label="Quero entender o que ainda me prende">
                Quero entender o que ainda me prende
              </CTA>
              <SmallPrint />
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
                  <p style={sans} className="mb-1 text-sm font-bold">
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

        {/* IDENTIFICAÇÃO RÁPIDA */}
        <Section>
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
            <div>
              <span
                style={sans}
                className="text-xs font-bold uppercase tracking-[0.14em] text-[#b4423d]"
              >
                Se você chegou por um anúncio e se reconheceu
              </span>
              <h2
                style={sans}
                className="mt-4 text-3xl font-extrabold leading-[1.05] tracking-[-0.04em] md:text-5xl"
              >
                A página é sobre esta parte estranha do pós-término.
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                "Você abre uma conversa antiga “só para ver uma coisa”.",
                "Sente raiva de manhã e saudade à noite.",
                "Repassa a última discussão procurando a fala perfeita.",
                "Não sabe se sente falta da pessoa, da rotina ou de quem você era.",
                "Foi você quem terminou, mas a culpa não terminou junto.",
                "Ainda existe contato por causa de filhos, trabalho ou família.",
              ].map(item => (
                <div
                  key={item}
                  className="rounded-lg border border-[#24262b]/12 bg-[#f7f5ef] p-4 text-sm font-medium leading-[1.45]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* MECANISMO */}
        <Section dark>
          <div className="mx-auto max-w-[860px]">
            <span
              style={sans}
              className="text-xs font-bold uppercase tracking-[0.14em] text-[#e7c66a]"
            >
              A ideia central do curso
            </span>
            <h2
              style={sans}
              className="mt-4 max-w-[760px] text-3xl font-extrabold leading-[1.02] tracking-[-0.04em] text-white md:text-6xl"
            >
              Você pode não estar preso à pessoa. Pode estar preso à pergunta.
            </h2>
            <div className="mt-9 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              <div className="rounded-lg bg-white/10 p-5 text-base font-semibold text-white">
                Qual das duas versões era a verdadeira?
              </div>
              <div className="rounded-lg bg-white/10 p-5 text-base font-semibold text-white">
                Eu exagerei?
              </div>
              <div className="rounded-lg bg-white/10 p-5 text-base font-semibold text-white">
                Por que ainda sinto falta?
              </div>
            </div>
            <p className="mt-9 max-w-[700px] text-lg leading-[1.6] text-white/80">
              Ninguém esquece aquilo que ainda está investigando. O curso não
              manda você apagar ninguém: ele ajuda a entender o que está
              mantendo essa história ativa.
            </p>
          </div>
        </Section>

        {/* PROPOSTA EM TRÊS CARTÕES */}
        <Section id="metodo">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span
                style={sans}
                className="text-xs font-bold uppercase tracking-[0.14em] text-[#b4423d]"
              >
                O que você leva
              </span>
              <h2
                style={sans}
                className="mt-3 text-3xl font-extrabold leading-[1.05] tracking-[-0.04em] md:text-5xl"
              >
                Um mapa para sair do modo confusão.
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
                "Compreender",
                "Por que essa relação continua ocupando espaço?",
              ],
              [
                "02",
                "Separar",
                "Saudade, culpa, alívio, responsabilidade, controle e risco não são a mesma coisa.",
              ],
              [
                "03",
                "Elaborar",
                "Reconhecer o que aconteceu e seguir sem depender de uma confissão.",
              ],
            ].map(([number, title, text]) => (
              <article
                key={number}
                className="rounded-xl border border-[#24262b]/12 bg-[#f7f5ef] p-6"
              >
                <span
                  style={sans}
                  className="text-4xl font-extrabold text-[#b4423d]/35"
                >
                  {number}
                </span>
                <h3 style={sans} className="mb-3 mt-6 text-2xl font-extrabold">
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
          <div className="grid items-start gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
            <div>
              <span
                style={sans}
                className="text-xs font-bold uppercase tracking-[0.14em] text-[#7c3730]"
              >
                Leia antes de decidir
              </span>
              <h2
                style={sans}
                className="mt-4 text-3xl font-extrabold leading-[1.03] tracking-[-0.04em] md:text-5xl"
              >
                Não conseguir esquecer não é o mesmo que querer retomar.
              </h2>
              <p className="mt-5 text-base leading-[1.6] text-[#24262b]/70">
                Um trecho real da primeira aula, seguido de uma pergunta que
                você pode levar para hoje.
              </p>
            </div>
            <div className="rounded-xl bg-white p-6 shadow-[8px_8px_0_#24262b] md:p-8">
              <p className="mb-5 text-lg leading-[1.6]">
                Conselhos como “corte o contato”, “ocupe a cabeça” ou “siga em
                frente” podem ajudar. Mas talvez não respondam às dúvidas que
                continuam abertas:
              </p>
              <p
                style={sans}
                className="mb-7 text-2xl font-extrabold leading-[1.15] text-[#b4423d]"
              >
                Por que os momentos bons pareciam tão verdadeiros? Por que você
                ficou? Por que ainda sente falta?
              </p>
              <div className="rounded-lg bg-[#f4eee3] p-5">
                <p
                  style={sans}
                  className="mb-2 text-sm font-bold uppercase tracking-[0.08em]"
                >
                  Uma pergunta da aula
                </p>
                <p className="mb-0 text-lg font-semibold leading-[1.45]">
                  <em>
                    Quero essa pessoa de volta ou quero compreender o que
                    aconteceu?
                  </em>
                </p>
              </div>
              <p className="mb-0 mt-6 text-sm leading-[1.5] text-[#24262b]/60">
                É assim que o curso funciona: conceito claro, cena reconhecível
                e exercício possível.
              </p>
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
              style={sans}
              className="text-xs font-bold uppercase tracking-[0.14em] text-[#b4423d]"
            >
              O produto
            </span>
            <h2
              style={sans}
              className="mt-3 text-3xl font-extrabold leading-[1.05] tracking-[-0.04em] md:text-5xl"
            >
              27 aulas para acompanhar a pergunta até ela mudar de lugar.
            </h2>
            <p className="mt-4 text-base leading-[1.6] text-[#24262b]/65">
              Cada aula explica um conceito, mostra uma situação cotidiana e
              propõe um exercício curto. O curso é 100% em texto — sem player de
              vídeo — para você ler e revisitar no seu ritmo.
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {modules.map(([number, title, description]) => (
              <details
                key={number}
                className="group rounded-lg border border-[#24262b]/12 bg-[#f7f5ef] p-5"
              >
                <summary className="flex cursor-pointer list-none items-center gap-4">
                  <span
                    style={sans}
                    className="text-sm font-extrabold text-[#b4423d]"
                  >
                    {number}
                  </span>
                  <span
                    style={sans}
                    className="flex-1 text-base font-bold leading-[1.25]"
                  >
                    {title}
                  </span>
                  <span className="text-2xl text-[#b4423d] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mb-0 ml-9 mt-4 border-t border-[#24262b]/10 pt-4 text-sm leading-[1.5] text-[#24262b]/65">
                  {description}
                </p>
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
              className="h-[360px] w-full rounded-xl object-cover object-top md:h-[430px]"
            />
            <div>
              <span
                style={sans}
                className="text-xs font-bold uppercase tracking-[0.14em] text-[#b4423d]"
              >
                Quem está por trás
              </span>
              <h2
                style={sans}
                className="mt-3 text-3xl font-extrabold leading-[1.05] tracking-[-0.04em] md:text-5xl"
              >
                Uma pergunta que aparece quase toda semana no consultório.
              </h2>
              <p className="mt-5 max-w-[650px] text-base leading-[1.65] text-[#24262b]/75">
                Eu sou Jorge Dias, psicólogo (CRP 08/31462), com foco em
                relações difíceis, padrões de controle e sofrimento relacional.
                Criei este curso para organizar, com calma e responsabilidade, a
                pergunta: “eu sei que me fez mal. Então por que não consigo
                parar de pensar?”
              </p>
              <div className="mt-6 rounded-lg border-l-4 border-[#b4423d] bg-white/60 px-5 py-4 text-sm font-medium leading-[1.55]">
                Curso psicoeducativo. Não substitui terapia e não diagnostica a
                outra pessoa.
              </div>
            </div>
          </div>
        </Section>

        {/* OFERTA */}
        <Section id="oferta" dark>
          <div className="mx-auto grid max-w-[1000px] items-start gap-10 md:grid-cols-[1fr_0.8fr] md:gap-16">
            <div>
              <span
                style={sans}
                className="text-xs font-bold uppercase tracking-[0.14em] text-[#e7c66a]"
              >
                Acesso completo
              </span>
              <h2
                style={sans}
                className="mt-3 text-4xl font-extrabold leading-[1.02] tracking-[-0.04em] text-white md:text-6xl"
              >
                Comece a entender o que ainda te prende.
              </h2>
              <ul className="mt-8 space-y-3 pl-0 text-base text-white/80">
                {[
                  "7 módulos e 27 aulas 100% em texto",
                  "Cerca de 6 horas de conteúdo",
                  "Mais de 20 fichas e exercícios",
                  "Acesso após confirmação pela Eduzz",
                  "7 dias de garantia pela Eduzz",
                ].map(item => (
                  <li key={item} className="flex list-none gap-3">
                    <span className="text-[#e7c66a]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-[#fffdf8] p-7 text-[#24262b] shadow-[8px_8px_0_#e7c66a]">
              <p
                style={sans}
                className="mb-2 text-xs font-bold uppercase tracking-[0.1em] text-[#b4423d]"
              >
                Curso completo
              </p>
              <p
                style={sans}
                className="mb-1 text-6xl font-extrabold tracking-[-0.06em]"
              >
                R$ 130
              </p>
              <p className="mb-2 text-sm font-medium text-[#24262b]/75">
                O valor de uma sessão individual para um percurso que você
                revisita no seu ritmo.
              </p>
              <p className="mb-6 text-xs text-[#24262b]/55">
                à vista ou parcelado, conforme o checkout da Eduzz
              </p>
              <CTA where="offer" label="Quero começar minha elaboração">
                Quero começar minha elaboração
              </CTA>
              <SmallPrint />
            </div>
          </div>
        </Section>

        {/* FAQ */}
        <Section>
          <div className="mx-auto max-w-[900px]">
            <h2
              style={sans}
              className="mb-8 text-3xl font-extrabold tracking-[-0.04em] md:text-5xl"
            >
              Antes de decidir, talvez você queira saber:
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              {faqs.map(([question, answer]) => (
                <details
                  key={question}
                  className="rounded-lg border border-[#24262b]/12 bg-[#f7f5ef] p-5"
                >
                  <summary
                    style={sans}
                    className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold"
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
              style={sans}
              className="text-4xl font-extrabold leading-[1.02] tracking-[-0.05em] md:text-6xl"
            >
              Superar talvez não seja apagar. Talvez seja lembrar sem se
              abandonar.
            </h2>
            <p className="mx-auto mt-5 max-w-[570px] text-base leading-[1.6] text-[#24262b]/70">
              Comece pelo que ainda está aberto. O resto do percurso você faz no
              seu ritmo.
            </p>
            <div className="mt-8">
              <CTA where="final" label="Quero acessar o curso">
                Quero acessar o curso
              </CTA>
              <SmallPrint />
            </div>
          </div>
        </section>

        <section className="bg-[#ead6c8] px-5 py-9">
          <div className="mx-auto max-w-[1080px] text-sm leading-[1.6] text-[#24262b]/75">
            <p style={sans} className="mb-2 font-bold text-[#24262b]">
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
            <p style={sans} className="mb-0 text-lg font-extrabold">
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
