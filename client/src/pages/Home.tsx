import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import {
  Menu,
  X,
  MessageCircle,
  Award,
  Clock,
  GraduationCap,
  Brain,
  BookOpen,
  Users,
  ShieldCheck,
  Video,
  Star,
  Quote,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [, setLocation] = useLocation();

  useEffect(() => {
    document.title =
      "Psicólogo online para relações e dependência emocional | Jorge Dias";

    let metaDesc = document.querySelector('meta[name="description"]');

    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }

    metaDesc.setAttribute(
      "content",
      "Atendimento psicológico online, individual e para casais, com base psicanalítica. Relações tóxicas, relações abusivas, dependência emocional e conflitos relacionais. Jorge Dias — CRP 08/31462."
    );

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "O trabalho", href: "#trabalho" },
    { name: "Para quem é", href: "#para-quem" },
    { name: "Sobre mim", href: "#profissional" },
    { name: "Atendimento", href: "#clinica" },
  ];

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setLocation("/obrigado");
  };

  const handleScrollTo = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    id: string
  ) => {
    e.preventDefault();

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="selection:bg-accent/30 selection:text-primary">
      {/* HEADER */}
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-background/95 py-4 shadow-sm backdrop-blur-md"
            : "bg-transparent py-5"
        }`}
      >
        <nav className="container flex items-center justify-between gap-2">
          <Link
            href="/"
            className="min-w-0 flex-1 whitespace-nowrap font-display text-[15px] font-bold leading-none tracking-[-0.02em] text-primary sm:text-base md:flex-none md:text-xl"
          >
            Jorge Dias{" "}
            <span className="font-normal opacity-70">
              — Atendimento psicológico online
            </span>
          </Link>

          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="nav-link">
                {link.name}
              </a>
            ))}
          </div>

          <button
            className="shrink-0 p-1 text-primary md:hidden"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Abrir menu"
          >
            <Menu size={28} />
          </button>
        </nav>
      </header>

      {/* MENU MOBILE */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] flex flex-col bg-background p-7"
          >
            <div className="mb-10 flex justify-end">
              <button
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Fechar menu"
              >
                <X size={28} />
              </button>
            </div>

            <div className="flex flex-col gap-6">
              {navLinks.map(link => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-display text-2xl font-semibold text-primary"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="mt-auto border-t border-border/50 pt-5">
              <p className="text-sm text-foreground/60">
                Jorge Dias — Psicólogo
              </p>
              <p className="mt-1 text-sm text-foreground/60">CRP 08/31462</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-primary text-primary-foreground">
          <div className="container relative min-h-[650px] pb-10 pt-14 sm:pt-16 lg:min-h-[650px] lg:pb-14 lg:pt-32">
            <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
              <picture>
                <source
                  media="(max-width: 767px)"
                  srcSet="jorge-banner-frontal-mobile.webp"
                />
                <img
                  src="jorge-banner-frontal.webp"
                  alt="Jorge Dias, psicólogo"
                  fetchPriority="high"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
              </picture>

              <div className="absolute inset-0 z-10 bg-gradient-to-r from-primary via-primary/80 to-primary/15" />
            </div>

            <div className="relative z-10 max-w-xl py-5 lg:max-w-2xl lg:py-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
                  <span className="h-px w-8 bg-accent" />
                  Atendimento psicológico online
                </span>

                <h1 className="mb-5 max-w-[90%] font-display text-primary-foreground lg:max-w-xl">
                  Um espaço para falar sobre o que você vive.
                </h1>

                <p className="mb-4 max-w-[78%] font-serif text-xl leading-tight text-secondary md:text-2xl lg:max-w-xl">
                  Psicoterapia de base psicanalítica para compreender relações,
                  conflitos e padrões que se repetem.
                </p>

                <p className="mb-6 max-w-[72%] text-base leading-relaxed text-primary-foreground/70 lg:max-w-xl">
                  Atendimento individual e para casais, com escuta clínica e
                  respeito ao tempo de cada processo.
                </p>

                <p className="mb-7 text-sm text-primary-foreground/60">
                  Jorge Dias — Psicólogo | CRP 08/31462
                </p>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    onClick={e => handleScrollTo(e, "clinica")}
                    className="btn-high-ticket !bg-accent !text-primary-foreground hover:!bg-secondary hover:!text-primary"
                  >
                    Consultar disponibilidade
                  </button>

                  <a
                    href="#trabalho"
                    onClick={e => handleScrollTo(e, "trabalho")}
                    className="inline-flex items-center justify-center rounded-sm border border-primary-foreground/30 px-6 py-4 text-center text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary-foreground/10"
                  >
                    Conhecer o trabalho
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* INTRODUÇÃO */}
        <section className="bg-white py-12 md:py-16">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                Um espaço para falar
              </span>

              <h2 className="mb-5">Você não precisa entender tudo sozinho.</h2>

              <p className="text-lg leading-relaxed text-foreground/80">
                A psicoterapia oferece um espaço para compreender relações,
                conflitos e padrões que se repetem — com cuidado e sem respostas
                prontas.
              </p>
            </div>
          </div>
        </section>

        {/* PARA QUEM É */}
        <section id="para-quem" className="bg-white py-12 md:py-16">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <div className="mb-9 text-center">
                <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Para quem é
                </span>

                <h2>Atendimento individual e para casais</h2>

                <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-foreground/75">
                  O formato depende da demanda e do que precisa ser trabalhado.
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {/* CARD INDIVIDUAL */}
                <article className="rounded-2xl border border-border/50 bg-secondary/20 p-5 shadow-sm md:p-6">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Users size={20} />
                    </div>

                    <div>
                      <span className="mb-1 inline-block rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                        Sessões individuais
                      </span>

                      <h3 className="font-display text-xl font-semibold leading-tight text-primary">
                        Para olhar para si
                      </h3>
                    </div>
                  </div>

                  <p className="mb-4 text-base leading-relaxed text-foreground/80">
                    Para quem vive relações difíceis, dependência emocional ou
                    dificuldade de estabelecer limites.
                  </p>

                  <ul className="space-y-2.5 text-sm leading-relaxed text-foreground/75">
                    <li>• Relações tóxicas ou abusivas</li>
                    <li>• Dependência emocional</li>
                    <li>• Repetição de padrões</li>
                  </ul>
                </article>

                {/* CARD CASAIS */}
                <article className="rounded-2xl border border-border/50 bg-secondary/20 p-5 shadow-sm md:p-6">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                      <Users size={20} />
                    </div>

                    <div>
                      <span className="mb-1 inline-block rounded-full bg-accent/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                        Sessões para casais
                      </span>

                      <h3 className="font-display text-xl font-semibold leading-tight text-primary">
                        Para cuidar da relação
                      </h3>
                    </div>
                  </div>

                  <p className="mb-4 text-base leading-relaxed text-foreground/80">
                    Para casais que desejam compreender melhor a relação e
                    construir novas formas de diálogo.
                  </p>

                  <ul className="space-y-2.5 text-sm leading-relaxed text-foreground/75">
                    <li>• Conflitos persistentes</li>
                    <li>• Dificuldade de comunicação</li>
                    <li>• Ciúmes e inseguranças</li>
                    <li>• Distanciamento e decisões sobre a relação</li>
                  </ul>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* COMO FUNCIONA */}
        <section className="bg-background py-12 md:py-16">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <div className="mb-8 text-center">
                <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Como funciona
                </span>

                <h2>Uma escuta com direção clínica</h2>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="flex items-start gap-3 rounded-xl border border-border/50 bg-secondary/20 p-4">
                  <ShieldCheck
                    className="mt-0.5 shrink-0 text-accent"
                    size={22}
                  />
                  <div>
                    <h3 className="mb-1 font-display text-base font-semibold text-primary">
                      Escuta clínica
                    </h3>
                    <p className="text-sm leading-relaxed text-foreground/70">
                      Um espaço reservado para falar sobre sua história.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-border/50 bg-secondary/20 p-4">
                  <Video className="mt-0.5 shrink-0 text-accent" size={22} />
                  <div>
                    <h3 className="mb-1 font-display text-base font-semibold text-primary">
                      Atendimento online
                    </h3>
                    <p className="text-sm leading-relaxed text-foreground/70">
                      Sessões individuais ou para casais via Google Meet.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-border/50 bg-secondary/20 p-4">
                  <Brain className="mt-0.5 shrink-0 text-accent" size={22} />
                  <div>
                    <h3 className="mb-1 font-display text-base font-semibold text-primary">
                      Base psicanalítica
                    </h3>
                    <p className="text-sm leading-relaxed text-foreground/70">
                      Investigação de conflitos, desejos e repetições.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-foreground/85">
                <p>
                  Sessões de 50 minutos, sem protocolo rígido. No primeiro
                  contato, compreendemos a demanda e verificamos se o
                  atendimento é adequado para o momento.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PROFISSIONAL */}
        <section id="profissional" className="bg-white py-12 md:py-16">
          <div className="container">
            <div className="mx-auto max-w-5xl">
              <div className="mb-8 text-center">
                <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Sobre o profissional
                </span>
                <h2>Conheça Jorge Dias</h2>
              </div>

              <div className="grid items-center gap-7 rounded-2xl border border-border/40 bg-secondary/20 p-5 shadow-sm md:grid-cols-12 md:gap-9 md:p-9">
                <div className="flex justify-center md:col-span-4">
                  <div className="relative h-48 w-48 overflow-hidden rounded-full border-4 border-white shadow-lg md:h-60 md:w-60">
                    <img
                      src="jorge-hero-clinic-circle.webp"
                      alt="Jorge Dias, psicólogo clínico, sentado em uma poltrona"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </div>

                <div className="space-y-5 md:col-span-8">
                  <div>
                    <h3 className="mb-2 font-display text-2xl font-semibold text-primary">
                      Jorge Dias
                    </h3>
                    <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                      Psicólogo — CRP 08/31462
                    </p>
                  </div>

                  <div className="space-y-3 text-base leading-relaxed text-foreground/80 md:text-lg">
                    <p>
                      Atendimento psicológico online, individual e para casais,
                      com base psicanalítica.
                    </p>
                    <p>
                      Psicólogo formado pela UEL, com pós-graduações clínicas e
                      mais de 3.000 horas de atendimento.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="flex items-start gap-3 rounded-lg border border-border/50 bg-white p-3">
                      <GraduationCap
                        className="mt-0.5 shrink-0 text-accent"
                        size={20}
                      />
                      <span className="text-xs font-semibold leading-relaxed text-foreground/85">
                        Graduação em Psicologia pela UEL
                      </span>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg border border-border/50 bg-white p-3">
                      <Award
                        className="mt-0.5 shrink-0 text-accent"
                        size={20}
                      />
                      <span className="text-xs font-semibold leading-relaxed text-foreground/85">
                        Pós-graduação em Transtornos da Personalidade
                      </span>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg border border-border/50 bg-white p-3">
                      <Brain
                        className="mt-0.5 shrink-0 text-accent"
                        size={20}
                      />
                      <span className="text-xs font-semibold leading-relaxed text-foreground/85">
                        Pós-graduação em Neuropsicologia
                      </span>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg border border-border/50 bg-white p-3">
                      <BookOpen
                        className="mt-0.5 shrink-0 text-accent"
                        size={20}
                      />
                      <span className="text-xs font-semibold leading-relaxed text-foreground/85">
                        Pós-graduação em Existencialismo
                      </span>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg border border-border/50 bg-white p-3 sm:col-span-2">
                      <Clock
                        className="mt-0.5 shrink-0 text-accent"
                        size={20}
                      />
                      <span className="text-xs font-semibold leading-relaxed text-foreground/85">
                        Mais de 3.000 horas de atendimento clínico
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DEPOIMENTOS */}
        <section className="bg-secondary/20 py-12 md:py-16">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <div className="mb-10 text-center">
                <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  O que dizem
                </span>
                <h2 className="mb-3">Depoimentos de pacientes</h2>
                <p className="text-foreground/70">
                  Mais de 900 atendimentos realizados
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {/* Depoimento 1 */}
                <article className="rounded-2xl border border-border/40 bg-white p-5 shadow-sm md:p-6">
                  <div className="mb-3 flex items-center gap-1 text-accent">
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                  </div>
                  <p className="mb-4 text-sm leading-relaxed text-foreground/80">
                    “Os meus atendimentos com o Jorge tem sido ótimos! Me sinto
                    à vontade de compartilhar as minhas questões e sempre tenho
                    de volta uma conversa e feedbacks que agregam de verdade.
                    Super indico.”
                  </p>
                  <p className="text-xs font-semibold text-primary">
                    Thamires
                  </p>
                </article>

                {/* Depoimento 2 */}
                <article className="rounded-2xl border border-border/40 bg-white p-5 shadow-sm md:p-6">
                  <div className="mb-3 flex items-center gap-1 text-accent">
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                  </div>
                  <p className="mb-4 text-sm leading-relaxed text-foreground/80">
                    “Um profissional empático, responsável e competente! Ele
                    consegue transformar a sessão em um espaço seguro e
                    acolhedor.”
                  </p>
                  <p className="text-xs font-semibold text-primary">Renato</p>
                </article>

                {/* Depoimento 3 */}
                <article className="rounded-2xl border border-border/40 bg-white p-5 shadow-sm md:p-6">
                  <div className="mb-3 flex items-center gap-1 text-accent">
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                  </div>
                  <p className="mb-4 text-sm leading-relaxed text-foreground/80">
                    “Gostaria de expressar minha gratidão pelo excelente trabalho
                    do Jorge. Desde que comecei a terapia com ele, tenho
                    experimentado um progresso significativo. Sua empatia e
                    compreensão têm sido fundamentais.”
                  </p>
                  <p className="text-xs font-semibold text-primary">Alberto</p>
                </article>

                {/* Depoimento 4 */}
                <article className="rounded-2xl border border-border/40 bg-white p-5 shadow-sm md:p-6">
                  <div className="mb-3 flex items-center gap-1 text-accent">
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                  </div>
                  <p className="mb-4 text-sm leading-relaxed text-foreground/80">
                    “Já faço acompanhamento com Jorge tem algum tempo e é
                    realmente perceptível e gratificante a evolução.”
                  </p>
                  <p className="text-xs font-semibold text-primary">Ronaldo</p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* CTA INTERMEDIÁRIO */}
        <section className="bg-white py-12 md:py-14">
          <div className="container">
            <div className="mx-auto max-w-xl text-center">
              <h2 className="mb-4">Talvez o próximo passo seja falar.</h2>

              <p className="mb-7 text-lg leading-relaxed text-foreground/75">
                Se algo aqui se aproxima do que você vive, entre em contato para
                conhecer o atendimento e consultar a disponibilidade.
              </p>

              <button
                onClick={e => handleScrollTo(e, "clinica")}
                className="inline-flex w-full items-center justify-center rounded-md bg-primary px-7 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-lg transition-colors hover:bg-accent hover:text-primary sm:w-auto"
              >
                Consultar disponibilidade
              </button>
            </div>
          </div>
        </section>

        {/* O TRABALHO */}
        <section id="trabalho" className="bg-background py-12 md:py-16">
          <div className="container">
            <div className="mx-auto max-w-3xl">
              <div className="mb-9 text-center">
                <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  O trabalho terapêutico
                </span>
                <h2>Mais do que encontrar um rótulo</h2>
              </div>

              <div className="space-y-5 text-lg leading-relaxed text-foreground/90">
                <p>
                  Muitas pessoas chegam buscando um{" "}
                  <strong>psicólogo online para relacionamento tóxico</strong>{" "}
                  ou para relacionamento abusivo, após viver controle,
                  desvalorização e dificuldade de se afastar. Outras procuram
                  ajuda por dependência emocional ou conflitos que se repetem.
                </p>

                <div className="border-l-4 border-primary bg-white/70 p-5 shadow-sm md:p-6">
                  <p className="mb-0 text-center font-display text-xl font-semibold leading-snug text-primary">
                    Compreender não é justificar.
                    <br />É reconhecer o que acontece.
                  </p>
                </div>

                <p>
                  A escuta psicanalítica considera a história, os desejos e os
                  efeitos dessas experiências — sem reduzir a pessoa a um
                  rótulo.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* DEPENDÊNCIA EMOCIONAL */}
        <section className="bg-secondary/25 py-12 md:py-16">
          <div className="container">
            <div className="mx-auto max-w-3xl">
              <div className="mb-8 text-center">
                <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Dependência emocional
                </span>
                <h2>Quando a relação ocupa espaço demais</h2>
              </div>

              <div className="space-y-5 text-lg leading-relaxed text-foreground/90">
                <p>
                  Quem busca um{" "}
                  <strong>psicólogo online para dependência emocional</strong>{" "}
                  pode estar lidando com medo de perder o outro, necessidade de
                  aprovação ou dificuldade de dizer não. A psicoterapia
                  investiga o que esse vínculo representa e por que certos
                  padrões continuam.
                </p>

                <div className="border-l-4 border-accent bg-white/70 p-5 shadow-sm md:p-6">
                  <p className="mb-0 text-center font-display text-xl font-semibold leading-snug text-primary">
                    O objetivo não é impor uma decisão.
                    <br />É ampliar as possibilidades de escolha.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NARCISISMO */}
        <section className="bg-white py-12 md:py-16">
          <div className="container">
            <div className="mx-auto max-w-3xl">
              <div className="mb-8 text-center">
                <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Relações e narcisismo
                </span>
                <h2>Comportamentos não são diagnósticos</h2>
              </div>

              <div className="space-y-5 text-lg leading-relaxed text-foreground/90">
                <p>
                  Algumas pessoas procuram um{" "}
                  <strong>psicólogo online para narcisismo</strong> após
                  relações marcadas por controle, desvalorização ou
                  instabilidade.
                </p>

                <p>
                  Comportamentos narcisistas podem aparecer em diferentes
                  relações e não permitem concluir, sozinhos, que exista um
                  transtorno de personalidade. O foco é compreender a
                  experiência de quem busca ajuda — não diagnosticar terceiros.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TRAUMA */}
        <section className="bg-background py-12 md:py-16">
          <div className="container">
            <div className="mx-auto max-w-3xl">
              <div className="mb-8 text-center">
                <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Experiências difíceis
                </span>
                <h2>Algumas marcas continuam presentes</h2>
              </div>

              <div className="space-y-5 text-lg leading-relaxed text-foreground/90">
                <p>
                  Violência, abuso, abandono e outras experiências difíceis
                  podem continuar influenciando a forma de se relacionar.
                </p>

                <p>
                  Quem procura um <strong>psicólogo online para trauma</strong>{" "}
                  encontra um espaço para falar sobre isso com respeito aos
                  próprios limites e ao tempo de cada processo.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* IMAGEM EDITORIAL */}
        <section className="overflow-hidden bg-background pb-8 pt-0 md:py-12">
          <div className="container">
            <figure className="relative -mx-4 aspect-[16/9] w-[calc(100%+2rem)] overflow-hidden sm:mx-auto sm:aspect-[16/7] sm:w-auto sm:max-w-5xl">
              <img
                src="jorge-divan-banner-clean.webp"
                alt="Jorge Dias em um divã no consultório"
                loading="lazy"
                decoding="async"
                className="h-full w-full scale-[1.18] object-cover object-center"
              />
            </figure>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-white py-12 md:py-16">
          <div className="container">
            <div className="mx-auto max-w-3xl">
              <div className="mb-8 text-center">
                <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Perguntas frequentes
                </span>
                <h2>Antes de agendar</h2>
              </div>

              <div className="space-y-3">
                <details className="group rounded-xl border border-border/40 bg-white p-5 shadow-sm">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold leading-snug text-primary md:text-xl">
                    <span>Qual é a abordagem utilizada?</span>
                    <span className="shrink-0 text-3xl font-light text-accent transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div className="mt-4 border-t border-border/20 pt-4 text-base leading-relaxed text-foreground/80">
                    <p className="mb-0">
                      A escuta é baseada na psicanálise e considera a história,
                      os conflitos e os padrões de cada pessoa.
                    </p>
                  </div>
                </details>

                <details className="group rounded-xl border border-border/40 bg-white p-5 shadow-sm">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold leading-snug text-primary md:text-xl">
                    <span>Você faz diagnóstico de narcisismo?</span>
                    <span className="shrink-0 text-3xl font-light text-accent transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div className="mt-4 border-t border-border/20 pt-4 text-base leading-relaxed text-foreground/80">
                    <p className="mb-0">
                      Não diagnostico terceiros. Comportamentos narcisistas
                      podem aparecer em diferentes relações e não confirmam,
                      sozinhos, um transtorno de personalidade.
                    </p>
                  </div>
                </details>

                <details className="group rounded-xl border border-border/40 bg-white p-5 shadow-sm">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold leading-snug text-primary md:text-xl">
                    <span>Você atende casais?</span>
                    <span className="shrink-0 text-3xl font-light text-accent transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div className="mt-4 border-t border-border/20 pt-4 text-base leading-relaxed text-foreground/80">
                    <p className="mb-0">
                      Sim. O atendimento pode ser individual ou para casais; no
                      trabalho conjunto, é importante que todos desejem
                      participar.
                    </p>
                  </div>
                </details>

                <details className="group rounded-xl border border-border/40 bg-white p-5 shadow-sm">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold leading-snug text-primary md:text-xl">
                    <span>Como são as sessões?</span>
                    <span className="shrink-0 text-3xl font-light text-accent transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div className="mt-4 border-t border-border/20 pt-4 text-base leading-relaxed text-foreground/80">
                    <p className="mb-0">
                      As sessões têm 50 minutos e acontecem online via Google
                      Meet. A frequência é combinada conforme a demanda.
                    </p>
                  </div>
                </details>

                <details className="group rounded-xl border border-border/40 bg-white p-5 shadow-sm">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold leading-snug text-primary md:text-xl">
                    <span>O processo é rápido?</span>
                    <span className="shrink-0 text-3xl font-light text-accent transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div className="mt-4 border-t border-border/20 pt-4 text-base leading-relaxed text-foreground/80">
                    <p className="mb-0">
                      Cada processo tem seu tempo. A psicoterapia não promete
                      transformação imediata.
                    </p>
                  </div>
                </details>

                <details className="group rounded-xl border border-border/40 bg-white p-5 shadow-sm">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold leading-snug text-primary md:text-xl">
                    <span>As sessões são sigilosas?</span>
                    <span className="shrink-0 text-3xl font-light text-accent transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div className="mt-4 border-t border-border/20 pt-4 text-base leading-relaxed text-foreground/80">
                    <p className="mb-0">
                      Sim. Todo o conteúdo das sessões é protegido pelo sigilo
                      profissional. O atendimento online via Google Meet também
                      é realizado com o mesmo cuidado de privacidade.
                    </p>
                  </div>
                </details>

                <details className="group rounded-xl border border-border/40 bg-white p-5 shadow-sm">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold leading-snug text-primary md:text-xl">
                    <span>E se eu não me sentir à vontade?</span>
                    <span className="shrink-0 text-3xl font-light text-accent transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div className="mt-4 border-t border-border/20 pt-4 text-base leading-relaxed text-foreground/80">
                    <p className="mb-0">
                      O primeiro contato serve justamente para verificarmos se o
                      atendimento faz sentido para o seu momento. Não há
                      obrigação de continuar.
                    </p>
                  </div>
                </details>

                <details className="group rounded-xl border border-border/40 bg-white p-5 shadow-sm">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold leading-snug text-primary md:text-xl">
                    <span>Você atende situações urgentes?</span>
                    <span className="shrink-0 text-3xl font-light text-accent transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div className="mt-4 border-t border-border/20 pt-4 text-base leading-relaxed text-foreground/80">
                    <p className="mb-0">
                      Podemos avaliar atendimentos pontuais conforme a demanda e
                      a disponibilidade. Em risco imediato, procure a emergência
                      da sua região.
                    </p>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </section>

        {/* ATENDIMENTO */}
        <section
          id="clinica"
          className="scroll-mt-20 bg-primary py-12 text-primary-foreground md:py-16"
        >
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <div className="mb-8 text-center">
                <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Atendimento psicológico online
                </span>

                <h2 className="text-white">Vamos conversar?</h2>

                <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/75 md:text-lg">
                  Entre em contato para falar sobre sua demanda e consultar a
                  disponibilidade.
                </p>
              </div>

              <div className="grid gap-6 rounded-2xl border border-white/10 bg-white/5 p-5 shadow-2xl md:p-8 lg:grid-cols-2 lg:gap-10">
                <div className="flex flex-col justify-center">
                  <ul className="space-y-4 text-base">
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-primary">
                        ✓
                      </span>
                      <span className="text-primary-foreground/90">
                        Sessões individuais e para casais
                      </span>
                    </li>

                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-primary">
                        ✓
                      </span>
                      <span className="text-primary-foreground/90">
                        Sessões de 50 minutos
                      </span>
                    </li>

                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-primary">
                        ✓
                      </span>
                      <span className="text-primary-foreground/90">
                        Atendimento online via Google Meet
                      </span>
                    </li>
                  </ul>
                </div>

                <div
                  id="valor-agendamento"
                  className="flex flex-col items-center justify-center rounded-xl bg-white p-6 text-center shadow-xl md:p-8"
                >
                  <span className="mb-4 inline-flex rounded-full border border-accent/25 bg-accent/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-accent">
                    Atendimento online
                  </span>

                  <h3 className="mb-3 font-display text-xl font-semibold text-primary">
                    Consulte a disponibilidade
                  </h3>

                  <p className="mb-5 max-w-xs text-sm leading-relaxed text-foreground/65">
                    O primeiro contato ajuda a compreender a demanda e
                    esclarecer dúvidas. Sem compromisso.
                  </p>

                  <p className="mb-6 text-sm text-foreground/80">
                    Valor da sessão: <strong>R$ 130</strong>
                  </p>

                  <button
                    onClick={handleContactClick}
                    className="w-full rounded-md bg-primary px-5 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-colors duration-300 hover:bg-accent hover:text-primary"
                  >
                    Consultar disponibilidade
                  </button>

                  <p className="mt-3 text-xs italic text-foreground/50">
                    Você escolhe o melhor caminho: agendar horário, tirar dúvidas
                    ou atendimento imediato.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-border bg-background py-9">
        <div className="container flex flex-col items-center justify-between gap-5 md:flex-row">
          <div className="text-center md:text-left">
            <p className="text-xs font-semibold uppercase tracking-widest text-foreground/70">
              Jorge Dias — Psicólogo
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              CRP 08/31462 · Atendimento psicológico online
            </p>

            <p className="mt-2 text-[10px] uppercase tracking-widest text-muted-foreground">
              © {new Date().getFullYear()} Jorge Dias — Psicoterapia Clínica
            </p>
          </div>

          <div className="flex gap-6 text-[10px] font-semibold uppercase tracking-[0.18em]">
            <Link
              href="/politica-privacidade"
              className="transition-colors hover:text-primary"
            >
              Privacidade
            </Link>

            <Link
              href="/termos-uso"
              className="transition-colors hover:text-primary"
            >
              Termos
            </Link>
          </div>
        </div>
      </footer>

      {/* BOTÃO FLUTUANTE */}
      <button
        onClick={e => handleScrollTo(e, "clinica")}
        className="group fixed bottom-5 right-5 z-[100] rounded-full bg-primary p-4 text-primary-foreground shadow-2xl transition-transform hover:scale-110 md:bottom-8 md:right-8"
        aria-label="Consultar disponibilidade"
      >
        <MessageCircle size={25} fill="currentColor" />

        <span className="absolute right-full top-1/2 mr-4 hidden -translate-y-1/2 whitespace-nowrap rounded bg-primary px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100 md:block">
          Consultar disponibilidade
        </span>
      </button>
    </div>
  );
}
