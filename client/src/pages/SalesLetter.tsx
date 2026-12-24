import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Award, Clock, GraduationCap, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const CHECKOUT_URL = "https://chk.eduzz.com/R9JXK52P0X";
const VIDEO_EMBED_URL = "";
const GTM_ID = "";
const GOOGLE_ADS_ID = "";
const SITE_URL =
  "https://www.psicologojorgedias.online/superar-uma-relacao";
const base = (import.meta as any).env?.BASE_URL ?? "/";
const asset = (file: string) => `${base}${file}`;

const traps = [
  {
    number: "01",
    title: "Assuntos sem resposta",
    text: "Sua cabeça vira uma sala de roteiristas de madrugada, tentando explicar como alguém tão carinhoso virou um estranho sem aviso.",
  },
  {
    number: "02",
    title: "Confundir alívio com amor",
    text: "Depois de dias de frieza ou briga, um simples gesto de carinho faz você relaxar. Você chama o fim do sufoco de amor.",
  },
  {
    number: "03",
    title: "O outro define o que você sente",
    text: "A pessoa insiste que você está exagerando. Aos poucos, você para de confiar na própria cabeça e espera a aprovação dela até para ir embora.",
  },
  {
    number: "04",
    title: "A gangorra do quente e frio",
    text: "Num dia é carinho, no outro é distância. Sem padrão nenhum, você continua tentando acertar a fórmula para trazer quem ela era no começo.",
  },
  {
    number: "05",
    title: "Culpa de ir embora",
    text: "Quando a pessoa se faz de vítima, quem gosta de ajudar fica preso pela culpa. Parece que seguir a vida é abandonar alguém incapaz.",
  },
  {
    number: "06",
    title: "Esperar a confissão",
    text: "A ideia escondida de que essa porta só fecha no dia em que o outro pedir desculpas de verdade e admitir tudo o que fez.",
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
      "Tentar esquecer à força não funciona.",
      true
    );
    meta(
      "og:description",
      "Ficar com o pensamento preso em uma relação que já acabou não significa que ainda exista sentimento.",
      true
    );
    meta("og:type", "website", true);
    meta("og:url", SITE_URL, true);
    meta("og:image", asset("jorge-banner-frontal.webp"), true);
    meta("twitter:card", "summary_large_image");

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
  label = "Quero acessar o curso agora",
}: {
  where: string;
  label?: string;
}) {
  const classes =
    "w-full bg-primary text-primary-foreground hover:bg-accent hover:text-primary transition-colors duration-300 py-4 px-6 rounded-md font-semibold text-sm uppercase tracking-wider text-center inline-flex items-center justify-center";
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
    <div className="bg-white rounded-xl p-8 md:p-10 text-center flex flex-col items-center justify-center shadow-xl text-foreground">
      <div className="flex items-baseline justify-center gap-2 mb-1">
        <span className="text-base font-medium text-foreground/60">12x de</span>
        <span className="font-display text-4xl md:text-5xl font-bold text-primary tracking-tight">
          R$ 10,83
        </span>
      </div>

      <p className="text-sm text-foreground/80 mb-6">
        ou <strong>R$ 130 à vista</strong> (o valor de uma única sessão de
        terapia)
      </p>

      <CTA where={where} />

      <p className="text-xs text-foreground/50 italic mt-4 mb-0">
        Pix e cartão liberam na hora · 7 dias de garantia · Eduzz
      </p>
    </div>
  );
}

export default function SalesLetter() {
  setupPage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "O que prende", href: "#o-que-prende" },
    { name: "Os Módulos", href: "#curso" },
    { name: "O Profissional", href: "#profissional" },
    { name: "Amostra", href: "#amostra" },
  ];

  return (
    <div className="selection:bg-accent/30 selection:text-primary bg-background text-foreground">
      {/* HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md py-3 shadow-sm"
            : "bg-transparent py-6"
        }`}
      >
        <nav className="container flex items-center justify-between">
          <Link
            href="/"
            className={`font-display text-lg md:text-xl font-bold tracking-tighter transition-colors ${
              isScrolled ? "text-primary" : "text-white lg:text-primary"
            }`}
          >
            Jorge Dias{" "}
            <span className="font-normal opacity-70">· Psicólogo</span>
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
                  className="text-2xl font-display font-semibold text-primary"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* HERO — Foto menos saturada e reenquadrada */}
        <section className="relative min-h-[88svh] lg:min-h-[85vh] flex items-end lg:items-center pb-14 pt-28 lg:pt-20 lg:pb-12 bg-background overflow-hidden">
          {/* Imagem de fundo APENAS no Mobile */}
          <div className="absolute inset-0 z-0 lg:hidden">
            <img
              src={asset("jorge-banner-frontal.webp")}
              alt="Jorge Dias - Psicólogo"
              fetchPriority="high"
              decoding="sync"
              className="w-full h-full object-cover object-[50%_20%] saturate-[0.6]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/60 to-black/90" />
          </div>

          <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-display text-white lg:text-foreground mb-7 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight">
                Tentar “esquecer à força” não funciona.
              </h1>

              {/* Duas caixas complementares com fonte maior */}
              <div className="space-y-4 mb-9 max-w-xl">
                <div className="bg-white/15 lg:bg-primary backdrop-blur-sm text-white p-6 rounded-xl border border-white/20 lg:border-none">
                  <p className="font-sans text-xl md:text-2xl font-bold leading-snug mb-0">
                    Ficar com o pensamento preso em uma relação que já acabou não
                    significa que ainda exista sentimento.
                  </p>
                </div>

                <div className="bg-black/45 lg:bg-white backdrop-blur-sm p-6 rounded-xl border-l-4 border-accent shadow-sm">
                  <p className="text-lg md:text-xl text-white/95 lg:text-foreground/90 leading-snug mb-0">
                    <strong>A sua cabeça não repete só o que ela quer de volta:</strong>{" "}
                    ela repete tudo o que não conseguiu entender.
                  </p>
                </div>
              </div>

              <a
                href="#o-que-prende"
                className="btn-high-ticket !bg-white !text-black hover:!bg-gray-200 lg:!bg-primary lg:!text-primary-foreground lg:hover:!bg-accent lg:hover:!text-primary shadow-2xl lg:shadow-none inline-block"
              >
                Veja o que costuma prender você
              </a>
            </motion.div>

            {/* Imagem lateral APENAS no Desktop */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="hidden lg:block relative aspect-[4/5] max-w-md mx-auto lg:ml-auto bg-secondary overflow-hidden saturate-[0.65] hover:saturate-100 transition-all duration-700 shadow-2xl rounded-sm"
            >
              <img
                src={asset("jorge-banner-frontal.webp")}
                alt="Jorge Dias - Psicólogo"
                fetchPriority="high"
                decoding="sync"
                className="w-full h-full object-cover object-[50%_20%]"
              />
              <div className="absolute inset-0 bg-primary/5" />
            </motion.div>
          </div>
        </section>

        {/* ONDA 1 — 6 COISAS QUE PRENDEM (tipografia limpa + fonte dos cards maior) */}
        <section id="o-que-prende" className="bg-white pt-16 pb-16">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-primary text-center mb-12">
                6 coisas que mantêm você preso mesmo depois do fim
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {traps.map((item) => (
                  <div
                    key={item.number}
                    className="bg-white p-7 md:p-8 rounded-xl border border-border/40 border-l-4 border-l-primary shadow-sm"
                  >
                    <span className="font-sans text-xs font-bold uppercase tracking-widest text-accent block mb-2">
                      {item.number}
                    </span>
                    <h3 className="font-sans text-xl md:text-2xl font-bold text-primary mb-3 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-lg text-foreground/85 leading-relaxed mb-0">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ONDA 1 — 7 MÓDULOS E 27 AULAS */}
        <section
          id="curso"
          className="section-padding bg-[#ECEEEF] border-y border-border/30"
        >
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-primary text-center mb-10">
                O que você vai ler dentro do curso
              </h2>

              <div className="space-y-4">
                {modules.map((mod) => (
                  <details
                    key={mod.number}
                    open={mod.number === "01"}
                    className="group border border-border/40 bg-white rounded-2xl p-6 cursor-pointer shadow-sm transition-all select-none"
                  >
                    <summary className="font-sans text-lg md:text-xl font-bold text-primary list-none flex justify-between items-center gap-4">
                      <span className="flex items-start gap-3">
                        <span className="text-accent font-bold text-sm mt-1">
                          {mod.number}
                        </span>
                        <span>
                          {mod.title}
                          <span className="block text-sm font-normal text-foreground/55 mt-1">
                            {mod.lessons.length} aulas em texto
                          </span>
                        </span>
                      </span>
                      <span className="text-accent text-2xl font-light transition-transform duration-300 group-open:rotate-45 shrink-0">
                        +
                      </span>
                    </summary>

                    <div
                      className="mt-4 pt-4 border-t border-border/20 text-foreground/85 cursor-default space-y-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <p className="text-base md:text-lg text-foreground/75 italic mb-3">
                        {mod.subtitle}
                      </p>
                      <ul className="space-y-2 text-base md:text-lg">
                        {mod.lessons.map((lesson) => (
                          <li key={lesson} className="flex gap-2.5 items-start">
                            <span className="text-accent font-bold">·</span>
                            <span>{lesson}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ONDA 1 — O PROFISSIONAL */}
        <section id="profissional" className="pt-16 pb-16 bg-white">
          <div className="container">
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-secondary/20 p-8 md:p-12 rounded-2xl border border-border/40 shadow-sm">
                <div className="md:col-span-4 flex justify-center">
                  <div className="relative w-48 h-48 md:w-full md:h-64 rounded-full md:rounded-xl overflow-hidden shadow-lg border-4 border-white">
                    <img
                      src={asset("jorge-hero-clinic.webp")}
                      alt="Jorge Dias - Psicólogo"
                      fetchPriority="high"
                      decoding="sync"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                <div className="md:col-span-8 space-y-5">
                  <div>
                    <h4 className="text-2xl md:text-3xl font-sans font-bold text-primary mb-1">
                      Jorge Dias
                    </h4>
                    <p className="text-sm font-semibold text-accent uppercase tracking-wider">
                      Psicólogo · CRP 08/31462
                    </p>
                  </div>
                  <p className="text-lg md:text-xl text-foreground/85 leading-relaxed">
                    Condensei neste curso tudo o que mais ajuda no consultório
                    quando alguém diz:{" "}
                    <strong>
                      “eu sei que me fez mal, mas não consigo parar de pensar
                      nisso”
                    </strong>
                    .
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div className="flex items-center gap-3 bg-white p-3.5 rounded-lg border border-border/50">
                      <GraduationCap className="text-accent shrink-0" size={24} />
                      <span className="text-sm font-semibold text-foreground/90">
                        Psicologia pela Universidade Estadual de Londrina
                      </span>
                    </div>
                    <div className="flex items-center gap-3 bg-white p-3.5 rounded-lg border border-border/50">
                      <Award className="text-accent shrink-0" size={24} />
                      <span className="text-sm font-semibold text-foreground/90">
                        Transtornos de Personalidade, Neuropsicologia e
                        Existencialismo
                      </span>
                    </div>
                    <div className="flex items-center gap-3 bg-white p-3.5 rounded-lg border border-border/50 sm:col-span-2">
                      <Clock className="text-accent shrink-0" size={24} />
                      <span className="text-sm font-semibold text-foreground/90">
                        +3.000 horas de atendimento clínico
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ONDA 1 — PRIMEIRO CTA */}
        <section
          id="oferta-1"
          className="section-padding bg-primary text-primary-foreground"
        >
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white/5 border border-white/10 p-8 md:p-14 shadow-2xl rounded-2xl">
                <div className="space-y-4">
                  <h2 className="font-sans text-3xl md:text-4xl font-bold text-white leading-tight">
                    Anos de clínica pelo valor de uma única sessão.
                  </h2>
                  <p className="text-lg text-primary-foreground/85 leading-relaxed mb-0">
                    Tudo em texto, com mais de 20 exercícios práticos para ler
                    e consultar sempre que a cabeça voltar no mesmo assunto.
                  </p>
                </div>

                <OfferCard where="offer_1" />
              </div>
            </div>
          </div>
        </section>

        {/* ONDA 2 — APROFUNDAMENTO + 3 PASSOS */}
        <section className="bg-white pt-16 pb-16">
          <div className="container">
            <div className="max-w-3xl mx-auto space-y-6">
              <h2 className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-primary text-center mb-8">
                Por que “só bloquear” não resolve?
              </h2>
              <p className="text-xl text-foreground/90 leading-relaxed text-center">
                Ficar repetindo a mesma dúvida cansa, mas não fecha a história. O
                que fecha é enxergar com clareza o que aconteceu, sem esperar
                uma confissão que talvez nunca chegue.
              </p>

              <div className="mt-10 bg-white border border-border/50 shadow-sm p-8 rounded-2xl">
                <ul className="space-y-6 text-lg text-foreground/85">
                  <li className="flex items-start gap-4">
                    <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0 mt-0.5">
                      1
                    </span>
                    <span>
                      <strong>Entender</strong> por que uma relação que te fez
                      mal ainda aparece na sua cabeça.
                    </span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0 mt-0.5">
                      2
                    </span>
                    <span>
                      <strong>Separar</strong> saudade, culpa, alívio e controle
                      disfarçado de cuidado.
                    </span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center font-bold text-sm shrink-0 mt-0.5">
                      3
                    </span>
                    <span>
                      <strong>Fechar a porta</strong> cuidando do que depende de
                      você hoje.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ONDA 2 — AMOSTRA REAL */}
        <section
          id="amostra"
          className="section-padding bg-[#ECEEEF] border-y border-border/30"
        >
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-primary text-center mb-10">
                Leia um trecho antes de decidir
              </h2>

              <div className="bg-white rounded-2xl border border-border/40 shadow-sm overflow-hidden">
                <div className="flex items-center justify-between px-6 md:px-8 py-4 border-b border-border/20 bg-secondary/10">
                  <span className="font-sans text-xs font-bold uppercase tracking-widest text-primary">
                    Módulo 0 · Aula 1
                  </span>
                  <span className="text-xs text-foreground/60 italic">
                    Amostra real
                  </span>
                </div>

                <div className="p-6 md:p-10 space-y-6 text-lg text-foreground/90 leading-relaxed">
                  <p className="mb-0">
                    Seria ótimo se existisse um botão capaz de escanear uma
                    relação e imprimir um resultado:{" "}
                    <strong>diagnóstico da história, complicada</strong>; culpa,
                    43% sua e 57% da outra pessoa; recomendação, bloquear às
                    14h37.
                  </p>

                  <blockquote className="border-l-4 border-accent pl-5 py-1 my-6">
                    <p className="font-serif italic text-xl md:text-2xl text-primary mb-0">
                      “É como ir ao mercado comprar leite e voltar com uma
                      discussão sobre a infância do caixa, três quilos de culpa
                      e nenhum leite.”
                    </p>
                  </blockquote>

                  <div className="bg-secondary/15 rounded-xl p-6 border border-border/40">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="font-sans text-sm font-bold uppercase tracking-wider text-primary">
                        Exercício · A autópsia da saudade
                      </span>
                      <span className="text-xs text-foreground/60">
                        Módulo 1 · Aula 3
                      </span>
                    </div>
                    <ul className="space-y-2 text-base md:text-lg">
                      {[
                        "Naquele momento eu estava...",
                        "O que eu queria receber era...",
                        "A parte da relação que apareceu na memória foi...",
                        "O que ficou fora dessa memória foi...",
                      ].map((item) => (
                        <li
                          key={item}
                          className="bg-white rounded-lg px-4 py-3 border border-border/30 flex items-center gap-2.5"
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

        {/* ONDA 2 — SEGUNDO CTA FINAL */}
        <section
          id="oferta-final"
          className="section-padding bg-primary text-primary-foreground"
        >
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white/5 border border-white/10 p-8 md:p-14 shadow-2xl rounded-2xl">
                <div className="space-y-5">
                  <h2 className="font-sans text-3xl md:text-4xl font-bold text-white leading-tight">
                    Comece a organizar essa história hoje.
                  </h2>
                  <ul className="space-y-3 text-lg text-primary-foreground/85">
                    {[
                      "Leitura direta no celular",
                      "Mais de 20 exercícios práticos",
                      "Pix e cartão liberam na hora",
                      "7 dias de garantia pela Eduzz",
                    ].map((item) => (
                      <li key={item} className="flex gap-3 items-start">
                        <span className="text-accent font-bold">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <OfferCard where="offer_final" />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white section-padding">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-primary text-center mb-10">
                Perguntas frequentes
              </h2>
              <div className="space-y-4">
                {faqs.map(([question, answer]) => (
                  <details
                    key={question}
                    className="group border border-border/40 bg-white p-6 rounded-2xl cursor-pointer shadow-sm transition-all select-none"
                  >
                    <summary className="font-sans text-lg font-bold text-primary list-none flex justify-between items-center gap-4">
                      <span>{question}</span>
                      <span className="text-accent text-2xl font-light transition-transform duration-300 group-open:rotate-45 shrink-0">
                        +
                      </span>
                    </summary>
                    <p
                      className="mt-4 pt-4 border-t border-border/20 text-base md:text-lg text-foreground/80 leading-relaxed cursor-default mb-0"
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
        <section className="bg-secondary/20 border-t border-border/30 py-8 px-5">
          <div className="container">
            <div className="max-w-4xl mx-auto text-sm leading-relaxed text-foreground/80">
              <p className="font-sans font-bold text-primary mb-1">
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
        </section>
      </main>

      {/* FOOTER */}
      <footer className="py-12 bg-background border-t border-border">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-0">
            &copy; {new Date().getFullYear()} Jorge Dias · Psicólogo · CRP
            08/31462
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] font-semibold">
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
