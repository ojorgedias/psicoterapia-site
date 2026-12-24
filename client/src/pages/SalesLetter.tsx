import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Award, Clock, GraduationCap, Menu, ShieldCheck, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const CHECKOUT_URL = "https://chk.eduzz.com/R9JXK52P0X";
const VIDEO_EMBED_URL = "";
const GTM_ID = "";
const GOOGLE_ADS_ID = "";
const SITE_URL = "https://www.psicologojorgedias.online/superar-uma-relacao";
const base = (import.meta as any).env?.BASE_URL ?? "/";
const asset = (file: string) => `${base}${file}`;

const sansStyle = { fontFamily: "Inter, system-ui, sans-serif" };
const headStyle = {
  fontFamily: '"Plus Jakarta Sans", Inter, system-ui, sans-serif',
};

const traps = [
  {
    number: "01",
    badge: "Noite",
    title: "Assuntos sem resposta",
    text: "Sua cabeça vira uma sala de roteiristas de madrugada, tentando explicar como alguém tão carinhoso virou um estranho sem aviso.",
    tone: "featured",
  },
  {
    number: "02",
    badge: "Alívio",
    title: "Confundir alívio com amor",
    text: "Depois de dias de frieza ou briga, um simples gesto de carinho faz você relaxar. Você chama o fim do sufoco de amor.",
    tone: "card",
  },
  {
    number: "03",
    badge: "Dúvida",
    title: "O outro define o que você sente",
    text: "A pessoa insiste que você está exagerando. Aos poucos, você para de confiar na própria cabeça e espera a aprovação dela até para ir embora.",
    tone: "strip",
  },
  {
    number: "04",
    badge: "Ciclo",
    title: "A gangorra do quente e frio",
    text: "Num dia é carinho, no outro é distância. Sem padrão nenhum, você continua tentando acertar a fórmula para trazer quem ela era no começo.",
    tone: "card",
  },
  {
    number: "05",
    badge: "Culpa",
    title: "Culpa de ir embora",
    text: "Quando a pessoa se faz de vítima, quem gosta de ajudar fica preso pela culpa. Parece que seguir a vida é abandonar alguém incapaz.",
    tone: "strip",
  },
  {
    number: "06",
    badge: "Espera",
    title: "Esperar a confissão",
    text: "A ideia escondida de que essa porta só fecha no dia em que o outro pedir desculpas de verdade e admitir tudo o que fez.",
    tone: "featured",
  },
];

const modules = [
  {
    number: "00",
    title: "Comece aqui",
    lessons: ["Como usar este curso", "Quando a reflexão deve esperar"],
  },
  {
    number: "01",
    title: "Por que ainda penso nessa relação?",
    lessons: [
      "Pensar na relação não significa querer voltar",
      "Quando ainda existe contato",
      "Do que exatamente você sente falta?",
      "Quando uma explicação ajuda e quando limita",
    ],
  },
  {
    number: "02",
    title: "Quando o outro ocupa um lugar grande demais",
    lessons: [
      "Quando a interpretação do outro ocupa o seu lugar",
      "Quando a relação vira medida de valor",
      "O que você esperava que a relação resolvesse?",
      "Recuperar uma referência própria",
    ],
  },
  {
    number: "03",
    title: "Quando a relação é difícil de compreender",
    lessons: [
      "Quando a proximidade dá lugar à distância",
      "Quando o alívio parece amor",
      "Discordar não é o mesmo que invalidar",
      "Limites, sacrifícios e autonomia",
      "Um mapa para observar sem diagnosticar",
    ],
  },
  {
    number: "04",
    title: "Compreender sem justificar",
    lessons: [
      "Reconhecer o dano sem exigir perfeição",
      "Lembranças boas e responsabilidades diferentes",
      "Rótulos, comportamentos e limites do diagnóstico",
      "Segurança, reflexão e próximos passos",
    ],
  },
  {
    number: "05",
    title: "O que ainda falta entrar nessa história?",
    lessons: [
      "Compreender sem justificar",
      "O que você esperava encontrar nessa relação?",
      "Observar os próprios comportamentos",
      "O que está sob sua responsabilidade hoje?",
    ],
  },
  {
    number: "06",
    title: "Encerrar sem esperar confissão",
    lessons: [
      "O fim da relação não depende de uma confissão",
      "Elaborar é diferente de ruminar",
      "Recuperar a própria referência",
      "Segurança, próximos passos e o que começa agora",
    ],
  },
];

const faqs = [
  [
    "O curso é em vídeo ou em texto?",
    "100% em texto, para ler com calma no celular ou no computador, com fichas e exercícios práticos.",
  ],
  [
    "É terapia?",
    "Não. É psicoeducação. Não substitui psicoterapia nem atendimento em situações de risco.",
  ],
  [
    "Serve se eu ainda estou na relação?",
    "Sim, desde que não exista ameaça, violência, perseguição ou medo de retaliação.",
  ],
  [
    "É um teste para saber se meu ex é narcisista?",
    "Não. O curso não dá diagnóstico. Ele ajuda você a enxergar atitudes e padrões sem depender de rótulo.",
  ],
  [
    "Como recebo o acesso?",
    "Pix ou cartão liberam na hora pela Eduzz (Nutror). Boleto leva de 1 a 3 dias úteis.",
  ],
  [
    "E se eu não gostar?",
    "Você tem 7 dias para ler o material. Se não fizer sentido, é só pedir reembolso pela Eduzz.",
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
    document.title = "Afinal, o que significa superar uma relação? | Jorge Dias";
    meta(
      "description",
      "Material prático em texto para quem terminou uma relação difícil, mas ainda não conseguiu tirar a história da cabeça."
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
    meta("og:title", "Tentar esquecer à força não funciona.", true);
    meta(
      "og:description",
      "Ficar com o pensamento preso em uma relação que já acabou não significa que ainda exista sentimento.",
      true
    );
    meta("og:type", "website", true);
    meta("og:url", SITE_URL, true);
    meta("og:image", asset("jorge-banner-frontal.webp"), true);
    meta("twitter:card", "summary_large_image");

    if (!document.getElementById("sales-jakarta-font")) {
      const link = document.createElement("link");
      link.id = "sales-jakarta-font";
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap";
      document.head.appendChild(link);
    }

    const courseSchema = document.createElement("script");
    courseSchema.id = "sales-course-schema";
    courseSchema.type = "application/ld+json";
    courseSchema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Course",
      name: "Afinal, o que significa superar uma relação?",
      description:
        "Curso psicoeducativo em texto com exercícios para entender relações difíceis, culpa, limites e por que o pensamento fica preso após o término.",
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
  label = "Quero acessar agora",
}: {
  where: string;
  label?: string;
}) {
  const classes =
    "w-full bg-primary text-primary-foreground hover:bg-accent hover:text-primary transition-colors duration-300 py-3.5 px-5 rounded-md font-semibold text-xs sm:text-sm uppercase tracking-wider text-center inline-flex items-center justify-center";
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
      style={sansStyle}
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
    <div
      style={sansStyle}
      className="bg-white rounded-xl p-6 sm:p-8 text-center flex flex-col items-center justify-center shadow-xl text-foreground"
    >
      <div className="flex flex-wrap items-center justify-center gap-1.5 mb-3">
        <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">
          100% texto
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-accent/15 text-accent text-[10px] font-bold uppercase tracking-wider">
          Sem vídeo
        </span>
      </div>

      <div className="flex items-baseline justify-center gap-1.5 mb-1">
        <span className="text-sm font-medium text-foreground/60">12x de</span>
        <span
          style={headStyle}
          className="text-4xl sm:text-5xl font-extrabold text-primary tracking-tight tabular-nums"
        >
          R$ 10,83
        </span>
      </div>

      <p className="text-sm text-foreground/80 mb-5">
        ou <strong>R$ 130 à vista</strong> (o valor de uma única sessão)
      </p>

      <CTA where={where} />

      <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
        <span className="px-2.5 py-0.5 rounded-full bg-secondary/40 text-[11px] font-medium text-foreground/75">
          Pix & Cartão
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-secondary/40 text-[11px] font-medium text-foreground/75">
          7 dias de garantia
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-secondary/40 text-[11px] font-medium text-foreground/75">
          Eduzz
        </span>
      </div>
    </div>
  );
}

export default function SalesLetter() {
  setupPage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "O que prende", href: "#o-que-prende" },
    { name: "Aulas", href: "#curso" },
    { name: "Profissional", href: "#profissional" },
    { name: "Amostra", href: "#amostra" },
  ];

  return (
    <div
      style={sansStyle}
      className="selection:bg-accent/30 selection:text-primary bg-background text-foreground"
    >
      {/* HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md py-2.5 shadow-sm border-b border-border/30"
            : "bg-gradient-to-b from-black/55 to-transparent lg:bg-transparent py-2.5 lg:py-4"
        }`}
      >
        <nav className="container flex items-center justify-between">
          <Link
            href="/"
            style={headStyle}
            className={`text-base md:text-lg font-bold tracking-tight transition-colors ${
              isScrolled ? "text-primary" : "text-white lg:text-primary"
            }`}
          >
            Jorge Dias{" "}
            <span className="font-normal opacity-75">· Psicólogo</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="nav-link">
                {link.name}
              </a>
            ))}
          </div>

          <button
            className={`md:hidden ${isScrolled ? "text-primary" : "text-white"}`}
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Abrir menu"
          >
            <Menu size={24} />
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-background flex flex-col p-8"
          >
            <div className="flex justify-end mb-8">
              <button
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Fechar menu"
              >
                <X size={28} />
              </button>
            </div>
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  style={headStyle}
                  className="text-2xl font-bold text-primary"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* HERO — COMPACTO, SEM ESPAÇO VAZIO ACIMA */}
        <section className="relative min-h-[68svh] lg:min-h-[78vh] flex items-end lg:items-center pb-6 pt-0 lg:pt-14 lg:pb-10 bg-background overflow-hidden">
          <div className="absolute inset-0 z-0 lg:hidden">
            <img
              src={asset("jorge-banner-frontal.webp")}
              alt="Jorge Dias - Psicólogo"
              fetchPriority="high"
              decoding="sync"
              className="w-full h-full object-cover object-[50%_18%] saturate-[0.62]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/45 to-[#141718]" />
          </div>

          <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h1
                style={headStyle}
                className="text-white lg:text-foreground mb-3.5 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.08] tracking-tight"
              >
                Tentar “esquecer à força” não funciona.
              </h1>

              <div className="space-y-2 mb-4 max-w-xl">
                <div className="bg-[#1b2e2e] lg:bg-primary text-white px-4 py-3 rounded-xl border border-white/15 lg:border-none">
                  <p className="text-base sm:text-lg font-semibold leading-snug mb-0">
                    Ficar com o pensamento preso em uma relação que já acabou não
                    significa que ainda exista sentimento.
                  </p>
                </div>

                <div className="bg-white text-foreground px-4 py-3 rounded-xl border-l-4 border-accent shadow-sm">
                  <p className="text-sm sm:text-base leading-snug mb-0">
                    <strong className="text-primary">
                      A sua cabeça não repete só o que ela quer de volta:
                    </strong>{" "}
                    ela repete tudo o que não conseguiu entender.
                  </p>
                </div>
              </div>

              <a
                href="#o-que-prende"
                className="btn-high-ticket !bg-white !text-black hover:!bg-gray-100 lg:!bg-primary lg:!text-primary-foreground lg:hover:!bg-accent lg:hover:!text-primary inline-block"
              >
                Veja o que costuma prender você
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="hidden lg:block relative aspect-[4/4.6] max-w-md mx-auto lg:ml-auto bg-secondary overflow-hidden saturate-[0.65] hover:saturate-100 transition-all duration-500 shadow-xl rounded-2xl"
            >
              <img
                src={asset("jorge-banner-frontal.webp")}
                alt="Jorge Dias - Psicólogo"
                fetchPriority="high"
                decoding="sync"
                className="w-full h-full object-cover object-[50%_15%]"
              />
            </motion.div>
          </div>
        </section>

        {/* 6 COISAS — TEXTO EM PRIMEIRO PLANO + BADGES DE CONTEXTO */}
        <section id="o-que-prende" className="bg-white py-9 sm:py-12">
          <div className="container">
            <div className="max-w-5xl mx-auto">
              <h2
                style={headStyle}
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-primary text-center mb-5 max-w-xl mx-auto leading-tight"
              >
                6 coisas que prendem você depois do fim
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {traps.map((item) => {
                  const isFeatured = item.tone === "featured";
                  const isStrip = item.tone === "strip";
                  return (
                    <div
                      key={item.number}
                      className={`rounded-xl p-5 flex flex-col justify-between gap-3 ${
                        isFeatured
                          ? "bg-[#162627] text-white border border-primary/20"
                          : isStrip
                            ? "bg-[#F4F3EF] text-foreground border-l-4 border-l-accent"
                            : "bg-white text-foreground border border-border/60 shadow-xs"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                            isFeatured
                              ? "bg-white/15 text-white"
                              : "bg-primary/10 text-primary"
                          }`}
                        >
                          {item.number} · {item.badge}
                        </span>
                      </div>

                      <p
                        className={`text-[17px] sm:text-lg font-medium leading-snug mb-0 ${
                          isFeatured ? "text-white" : "text-foreground"
                        }`}
                      >
                        {item.text}
                      </p>

                      <span
                        className={`text-xs font-semibold tracking-wide ${
                          isFeatured ? "text-white/65" : "text-primary/70"
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* AULAS — PROTAGONISTAS, MÓDULOS RECUADOS */}
        <section
          id="curso"
          className="py-10 sm:py-14 bg-[#ECEEEF] border-y border-border/30"
        >
          <div className="container">
            <div className="max-w-5xl mx-auto">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <h2
                  style={headStyle}
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight text-primary mb-0"
                >
                  O que você lê lá dentro
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-white text-primary text-[11px] font-semibold border border-border/40">
                    Leitura direta
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white text-accent text-[11px] font-semibold border border-border/40">
                    +20 exercícios
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {modules.map((mod) => (
                  <div
                    key={mod.number}
                    className="bg-white rounded-xl border border-border/50 p-4 sm:p-5"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground/50">
                        Módulo {mod.number} · {mod.title}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-primary/8 text-primary text-[10px] font-bold shrink-0">
                        {mod.lessons.length} aulas
                      </span>
                    </div>

                    <ul className="space-y-1.5 pl-0 mb-0 list-none">
                      {mod.lessons.map((lesson, idx) => (
                        <li
                          key={lesson}
                          className="flex items-start gap-2.5 rounded-lg bg-[#F7F6F2] px-3 py-2 text-[15px] font-medium text-foreground leading-snug"
                        >
                          <span className="text-xs font-bold text-accent mt-0.5 shrink-0">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span>{lesson}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROFISSIONAL */}
        <section id="profissional" className="py-10 sm:py-14 bg-white">
          <div className="container">
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center bg-secondary/20 p-6 sm:p-8 md:p-10 rounded-2xl border border-border/40">
              <div className="md:col-span-5">
                <div className="aspect-[4/3] rounded-xl overflow-hidden border-2 border-white shadow-md">
                  <img
                    src={asset("jorge-hero-clinic.webp")}
                    alt="Jorge Dias - Psicólogo"
                    fetchPriority="high"
                    decoding="sync"
                    className="w-full h-full object-cover object-[50%_18%]"
                  />
                </div>
              </div>

              <div className="md:col-span-7 space-y-3.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold uppercase tracking-wider">
                    CRP 08/31462
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-accent/15 text-accent text-[11px] font-bold uppercase tracking-wider">
                    Sigilo
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white text-foreground/70 text-[11px] font-semibold border border-border/40">
                    Psicoeducação
                  </span>
                </div>

                <h2
                  style={headStyle}
                  className="text-2xl sm:text-3xl font-extrabold text-primary mb-0"
                >
                  Jorge Dias
                </h2>

                <p className="text-base sm:text-lg text-foreground/85 leading-relaxed mb-0">
                  Reuni aqui o que mais ajuda no consultório quando alguém diz:{" "}
                  <strong>
                    “eu sei que me fez mal, mas não consigo parar de pensar
                    nisso”
                  </strong>
                  .
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  <div className="flex items-center gap-2.5 bg-white p-3 rounded-lg border border-border/50">
                    <GraduationCap className="text-accent shrink-0" size={19} />
                    <span className="text-xs sm:text-sm font-medium text-foreground/90">
                      Psicologia — UEL
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 bg-white p-3 rounded-lg border border-border/50">
                    <Award className="text-accent shrink-0" size={19} />
                    <span className="text-xs sm:text-sm font-medium text-foreground/90">
                      Personalidade, Neuropsicologia e Existencialismo
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 bg-white p-3 rounded-lg border border-border/50 sm:col-span-2">
                    <Clock className="text-accent shrink-0" size={19} />
                    <span className="text-xs sm:text-sm font-medium text-foreground/90">
                      +3.000 horas de atendimento clínico
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRIMEIRO CTA */}
        <section
          id="oferta-1"
          className="py-10 sm:py-14 bg-primary text-primary-foreground"
        >
          <div className="container">
            <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-white/5 border border-white/10 p-6 sm:p-10 rounded-2xl">
              <div className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-white text-[10px] font-bold uppercase tracking-wider">
                    Leitura no celular
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-accent/25 text-white text-[10px] font-bold uppercase tracking-wider">
                    Uso contínuo
                  </span>
                </div>
                <h2
                  style={headStyle}
                  className="text-2xl sm:text-3xl font-extrabold text-white leading-tight mb-0"
                >
                  Anos de clínica pelo valor de uma única sessão.
                </h2>
                <p className="text-sm sm:text-base text-primary-foreground/85 leading-relaxed mb-0">
                  Exercícios práticos para ler e consultar sempre que a cabeça
                  voltar no mesmo assunto.
                </p>
              </div>
              <OfferCard where="offer_1" />
            </div>
          </div>
        </section>

        {/* APROFUNDAMENTO + 3 PASSOS */}
        <section className="bg-white py-10 sm:py-14">
          <div className="container">
            <div className="max-w-3xl mx-auto space-y-5">
              <div className="text-center">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-accent/15 text-accent text-[10px] font-bold uppercase tracking-wider mb-2">
                  Ruminação × Elaboração
                </span>
                <h2
                  style={headStyle}
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight text-primary mb-0"
                >
                  Por que “só bloquear” não resolve?
                </h2>
              </div>
              <p className="text-base sm:text-lg text-foreground/85 leading-relaxed text-center mb-0">
                Repetir a mesma dúvida cansa, mas não fecha a história. O que
                fecha é enxergar o que aconteceu sem esperar uma confissão.
              </p>

              <div className="bg-[#F4F3EF] border border-border/40 p-5 sm:p-6 rounded-2xl space-y-3">
                {[
                  [
                    "1",
                    "Entender",
                    "por que uma relação difícil ainda aparece na sua cabeça.",
                    "Clareza",
                  ],
                  [
                    "2",
                    "Separar",
                    "saudade, culpa, alívio e controle disfarçado de cuidado.",
                    "Critério",
                  ],
                  [
                    "3",
                    "Fechar a porta",
                    "cuidando do que depende de você hoje.",
                    "Autonomia",
                  ],
                ].map(([n, title, desc, tag]) => (
                  <div
                    key={n}
                    className="flex items-center justify-between gap-3 bg-white px-4 py-3 rounded-xl border border-border/30"
                  >
                    <div className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                        {n}
                      </span>
                      <p className="text-sm sm:text-base text-foreground/90 mb-0">
                        <strong className="text-primary">{title}</strong> {desc}
                      </p>
                    </div>
                    <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-primary/8 text-primary text-[10px] font-bold uppercase shrink-0">
                      {tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* AMOSTRA REAL */}
        <section
          id="amostra"
          className="py-10 sm:py-14 bg-[#ECEEEF] border-y border-border/30"
        >
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <h2
                  style={headStyle}
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight text-primary mb-0"
                >
                  Leia um trecho antes de decidir
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-white text-primary text-[11px] font-semibold border border-border/40">
                  Trecho real
                </span>
              </div>

              <div className="bg-white rounded-2xl border border-border/40 overflow-hidden">
                <div className="flex items-center justify-between px-5 py-3 border-b border-border/20 bg-secondary/10 text-xs font-semibold text-primary">
                  <span>Módulo 0 · Aula 1</span>
                  <span className="px-2 py-0.5 rounded-full bg-accent/15 text-accent text-[10px] font-bold uppercase">
                    Leitura
                  </span>
                </div>

                <div className="p-5 sm:p-8 space-y-5 text-base text-foreground/90 leading-relaxed">
                  <p className="mb-0">
                    Seria ótimo se existisse um botão capaz de escanear uma
                    relação e imprimir:{" "}
                    <strong>diagnóstico da história, complicada</strong>; culpa,
                    43% sua e 57% da outra pessoa; recomendação, bloquear às
                    14h37.
                  </p>

                  <blockquote className="border-l-4 border-accent pl-4 py-1 my-0">
                    <p className="text-base sm:text-lg font-medium text-primary mb-0">
                      “É como ir ao mercado comprar leite e voltar com uma
                      discussão sobre a infância do caixa, três quilos de culpa
                      e nenhum leite.”
                    </p>
                  </blockquote>

                  <div className="bg-secondary/15 rounded-xl p-5 border border-border/40">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold uppercase tracking-wider">
                        Exercício · A autópsia da saudade
                      </span>
                      <span className="text-xs text-foreground/60">
                        Módulo 1 · Aula 3
                      </span>
                    </div>
                    <ul className="space-y-2 text-sm sm:text-base pl-0 mb-0 list-none">
                      {[
                        "Naquele momento eu estava...",
                        "O que eu queria receber era...",
                        "A parte da relação que apareceu na memória foi...",
                        "O que ficou fora dessa memória foi...",
                      ].map((item) => (
                        <li
                          key={item}
                          className="bg-white rounded-lg px-3.5 py-2 border border-border/30 flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEGUNDO CTA FINAL */}
        <section
          id="oferta-final"
          className="py-10 sm:py-14 bg-primary text-primary-foreground"
        >
          <div className="container">
            <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-white/5 border border-white/10 p-6 sm:p-10 rounded-2xl">
              <div className="space-y-3.5">
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-white text-[10px] font-bold uppercase tracking-wider">
                    Acesso imediato
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-accent/25 text-white text-[10px] font-bold uppercase tracking-wider">
                    Garantia 7 dias
                  </span>
                </div>
                <h2
                  style={headStyle}
                  className="text-2xl sm:text-3xl font-extrabold text-white leading-tight mb-0"
                >
                  Comece a organizar essa história hoje.
                </h2>
                <ul className="space-y-2 text-sm sm:text-base text-primary-foreground/85 pl-0 mb-0 list-none">
                  {[
                    "Leitura direta no celular",
                    "Mais de 20 exercícios práticos",
                    "Pix e cartão liberam na hora",
                    "7 dias de garantia pela Eduzz",
                  ].map((item) => (
                    <li key={item} className="flex gap-2.5 items-start">
                      <span className="text-accent font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <OfferCard where="offer_final" />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white py-10 sm:py-14">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <h2
                style={headStyle}
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-primary text-center mb-6"
              >
                Perguntas frequentes
              </h2>
              <div className="space-y-3">
                {faqs.map(([question, answer]) => (
                  <details
                    key={question}
                    className="group border border-border/40 bg-white p-4 sm:p-5 rounded-xl cursor-pointer select-none"
                  >
                    <summary className="text-sm sm:text-base font-bold text-primary list-none flex justify-between items-center gap-4">
                      <span>{question}</span>
                      <span className="text-accent text-xl font-light transition-transform duration-200 group-open:rotate-45 shrink-0">
                        +
                      </span>
                    </summary>
                    <p
                      className="mt-3 pt-3 border-t border-border/20 text-sm text-foreground/80 leading-relaxed cursor-default mb-0"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SEGURANÇA */}
        <section className="bg-secondary/20 border-t border-border/30 py-6 px-5">
          <div className="container">
            <div className="max-w-4xl mx-auto flex items-start gap-3 text-xs sm:text-sm leading-relaxed text-foreground/80">
              <ShieldCheck className="text-primary shrink-0 mt-0.5" size={18} />
              <div>
                <p className="font-bold text-primary mb-1">
                  Se existe risco, a sua segurança vem primeiro
                </p>
                <p className="mb-0">
                  Se há ameaça, perseguição, violência, controle financeiro,
                  isolamento, monitoramento ou medo de retaliação, procure ajuda
                  adequada. Não use este curso para confrontar alguém que ameaça
                  você. Ligue 180 · 190 em emergências · CVV 188.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="py-8 bg-background border-t border-border">
        <div className="container flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[11px] uppercase tracking-widest text-muted-foreground mb-0">
            &copy; {new Date().getFullYear()} Jorge Dias · Psicólogo · CRP
            08/31462
          </p>
          <div className="flex gap-6 text-[11px] uppercase tracking-[0.18em] font-semibold">
            <Link
              href="/politica-privacidade"
              className="hover:text-primary transition-colors"
            >
              Privacidade
            </Link>
            <Link
              href="/termos-uso"
              className="hover:text-primary transition-colors"
            >
              Termos
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
