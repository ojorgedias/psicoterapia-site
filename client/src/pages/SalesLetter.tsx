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
    title: "Assuntos que ficaram sem resposta",
    text: "Sua cabeça vira uma sala de roteiristas trabalhando de madrugada, tentando explicar como alguém que era carinhoso virou um estranho sem dar aviso.",
  },
  {
    number: "02",
    title: "Confundir alívio com amor",
    text: "Depois de dias de frieza ou briga, um simples gesto de carinho faz seus ombros relaxarem. Você chama o fim do sufoco de amor verdadeiro.",
  },
  {
    number: "03",
    title: "Quando o outro define o que você sente",
    text: "A pessoa insiste que você está exagerando ou inventando coisas. Aos poucos, você para de confiar na própria cabeça e espera a aprovação dela até para ir embora.",
  },
  {
    number: "04",
    title: "A gangorra do quente e frio",
    text: "Num dia é carinho, no outro é distância. Sem padrão nenhum, você continua tentando acertar a fórmula para trazer de volta quem essa pessoa era no começo.",
  },
  {
    number: "05",
    title: "Sentir que o outro precisa de você",
    text: "Quando a pessoa se faz de vítima ou de coitadinha, quem gosta de ajudar fica preso pela culpa. Parece que seguir a própria vida é abandonar alguém incapaz.",
  },
  {
    number: "06",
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
      "Tentar esquecer à força não funciona. Sem entender o que ficou aberto, você só troca de assunto.",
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
      <span className="uppercase tracking-widest text-xs font-bold text-foreground/50 mb-4 block">
        7 módulos · 27 aulas em texto
      </span>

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
      {/* HEADER (mesmo estilo do Home) */}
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
        {/* HERO — Capa de Revista no Mobile + Foto Lateral no Desktop */}
        <section className="relative min-h-[88svh] lg:min-h-[85vh] flex items-end lg:items-center pb-14 pt-28 lg:pt-20 lg:pb-12 bg-background overflow-hidden">
          {/* Imagem de fundo APENAS no Mobile */}
          <div className="absolute inset-0 z-0 lg:hidden">
            <img
              src={asset("jorge-banner-frontal.webp")}
              alt="Jorge Dias - Psicólogo"
              fetchPriority="high"
              decoding="sync"
              className="w-full h-full object-cover object-top grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/65 to-black/92" />
          </div>

          <div className="container relative z-10 grid grid-cols-
