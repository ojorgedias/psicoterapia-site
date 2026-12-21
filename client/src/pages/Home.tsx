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
          <div className="container relative min-h-[620px] pb-10 pt-14 sm:pt-16 lg:min-h-[620px] lg:pb-14 lg:pt-28">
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

            <div className="relative z-10 max-w-xl py-5 lg:max-w-2xl lg:py-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
                  <span className="h-px w-8 bg-accent" />
                  Atendimento psicológico online
                </span>

                <h1 className="mb-4 max-w-[92%] font-display text-[1.85rem] leading-[1.15] text-primary-foreground sm:text-4xl lg:max-w-xl lg:text-[2.6rem]">
                  Às vezes a relação termina. Mas continua acontecendo dentro da mente.
                </h1>

                <p className="mb-5 max-w-[85%] text-base leading-relaxed text-primary-foreground/80 md:text-lg lg:max-w-xl">
                  Psicoterapia online para quem vive dependência emocional,
                  vínculos confusos e padrões que se repetem. Atendimento
                  individual e para casais.
                </p>

                <p className="mb-7 text-sm text-primary-foreground/55">
                  Jorge Dias — Psicólogo | CRP 08/31462
                </p>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    onClick={e => handleScrollTo(e, "clinica")}
                    className="btn-high-ticket !bg-accent !text-primary-foreground hover:!bg-secondary hover:!text-primary"
                  >
                    Agendar atendimento
                  </button>

                  <a
                    href="#trabalho"
                    onClick={e => handleScrollTo(e, "trabalho")}
                    className="inline-flex items-center justify-center rounded-sm border border-primary-foreground/30 px-6 py-4 text-center text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary-foreground/10"
                  >
                    Quero saber mais
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* INTRODUÇÃO */}
        <section className="bg-white py-10 md:py-14">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="mb-4 text-2xl md:text-3xl">
                Você não precisa entender tudo sozinho.
              </h2>
              <p className="text-base leading-relaxed text-foreground/75 md:text-lg">
                Muitas pessoas já sabem que a relação faz mal e ainda assim
                continuam pensando nela. A psicoterapia oferece um espaço para
                observar o que se repete, sem pressa e sem respostas prontas.
              </p>
            </div>
          </div>
        </section>

        {/* PARA QUEM É */}
        <section id="para-quem" className="bg-background py-12 md:py-16">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <div className="mb-8 text-center">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Para quem é
                </span>
                <h2 className="text-2xl md:text-3xl">
                  Atendimento individual e para casais
                </h2>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <article className="rounded-2xl border border-border/50 bg-white p-5 shadow-sm md:p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Users size={18} />
                    </div>
                    <div>
                      <span className="mb-1 inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                        Individual
                      </span>
                      <h3 className="font-display text-lg font-semibold text-primary">
                        Para quem se perde na relação
                      </h3>
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm leading-relaxed text-foreground/75">
                    <li>• Dependência emocional e medo de ficar sozinho</li>
                    <li>• Relações tóxicas ou abusivas</li>
                    <li>• Dificuldade de estabelecer limites</li>
                    <li>• Padrões que se repetem em diferentes vínculos</li>
                  </ul>
                </article>

                <article className="rounded-2xl border border-border/50 bg-white p-5 shadow-sm md:p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                      <Users size={18} />
                    </div>
                    <div>
                      <span className="mb-1 inline-block rounded-full bg-accent/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                        Casais
                      </span>
                      <h3 className="font-display text-lg font-semibold text-primary">
                        Para quem quer entender a relação
                      </h3>
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm leading-relaxed text-foreground/75">
                    <li>• Conflitos que se repetem sem solução</li>
                    <li>• Dificuldade de diálogo e escuta</li>
                    <li>• Ciúmes, insegurança e distanciamento</li>
                    <li>• Decisões sobre continuar ou terminar</li>
                  </ul>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* COMO FUNCIONA — layout corrigido (ícone à esquerda) */}
        <section className="bg-white py-12 md:py-14">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <div className="mb-8 text-center">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Como funciona
                </span>
                <h2 className="text-2xl md:text-3xl">
                  Escuta clínica, sem protocolo rígido
                </h2>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="flex items-start gap-3 rounded-xl border border-border/50 bg-secondary/15 p-4">
                  <ShieldCheck
                    className="mt-0.5 shrink-0 text-accent"
                    size={22}
                  />
                  <div>
                    <h3 className="mb-1 font-display text-base font-semibold text-primary">
                      Espaço protegido
                    </h3>
                    <p className="text-sm leading-relaxed text-foreground/70">
                      Um lugar para falar do que dói sem julgamento.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-border/50 bg-secondary/15 p-4">
                  <Video className="mt-0.5 shrink-0 text-accent" size={22} />
                  <div>
                    <h3 className="mb-1 font-display text-base font-semibold text-primary">
                      Online via Google Meet
                    </h3>
                    <p className="text-sm leading-relaxed text-foreground/70">
                      Sessões de 50 minutos, individuais ou de casal.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-border/50 bg-secondary/15 p-4">
                  <Brain className="mt-0.5 shrink-0 text-accent" size={22} />
                  <div>
                    <h3 className="mb-1 font-display text-base font-semibold text-primary">
                      Base psicanalítica
                    </h3>
                    <p className="text-sm leading-relaxed text-foreground/70">
                      Investigação do que se repete e do que sustenta o sofrimento.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROFISSIONAL */}
        <section id="profissional" className="bg-background py-12 md:py-16">
          <div className="container">
            <div className="mx-auto max-w-5xl">
              <div className="mb-8 text-center">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Sobre o profissional
                </span>
                <h2 className="text-2xl md:text-3xl">Jorge Dias</h2>
              </div>

              <div className="grid items-center gap-7 rounded-2xl border border-border/40 bg-white p-5 shadow-sm md:grid-cols-12 md:gap-8 md:p-8">
                <div className="flex justify-center md:col-span-4">
                  <div className="relative h-44 w-44 overflow-hidden rounded-full border-4 border-white shadow-lg md:h-56 md:w-56">
                    <img
                      src="jorge-hero-clinic-circle.webp"
                      alt="Jorge Dias, psicólogo clínico"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </div>

                <div className="space-y-4 md:col-span-8">
                  <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                    Psicólogo — CRP 08/31462
                  </p>

                  <p className="text-base leading-relaxed text-foreground/80">
                    Formado pela UEL, com pós-graduações em Transtornos da
                    Personalidade, Neuropsicologia e Existencialismo. Mais de
                    3.000 horas de atendimento clínico.
                  </p>

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    <div className="flex items-center gap-2.5 rounded-lg border border-border/50 bg-secondary/10 px-3 py-2.5">
                      <GraduationCap
                        className="shrink-0 text-accent"
                        size={18}
                      />
                      <span className="text-xs font-medium text-foreground/85">
                        Graduação em Psicologia — UEL
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 rounded-lg border border-border/50 bg-secondary/10 px-3 py-2.5">
                      <Award className="shrink-0 text-accent" size={18} />
                      <span className="text-xs font-medium text-foreground/85">
                        Pós em Transtornos da Personalidade
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 rounded-lg border border-border/50 bg-secondary/10 px-3 py-2.5">
                      <Brain className="shrink-0 text-accent" size={18} />
                      <span className="text-xs font-medium text-foreground/85">
                        Pós em Neuropsicologia
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 rounded-lg border border-border/50 bg-secondary/10 px-3 py-2.5">
                      <Clock className="shrink-0 text-accent" size={18} />
                      <span className="text-xs font-medium text-foreground/85">
                        +3.000 horas de atendimento
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DEPOIMENTOS */}
        <section className="bg-white py-12 md:py-16">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <div className="mb-9 text-center">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Depoimentos
                </span>
                <h2 className="mb-2 text-2xl md:text-3xl">
                  O que dizem quem já passou por aqui
                </h2>
                <p className="text-sm text-foreground/60">
                  Mais de 900 atendimentos realizados
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <article className="rounded-2xl border border-border/40 bg-secondary/10 p-5">
                  <div className="mb-2.5 flex gap-0.5 text-accent">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={13} fill="currentColor" />
                    ))}
                  </div>
                  <p className="mb-3 text-sm leading-relaxed text-foreground/80">
                    “Os meus atendimentos com o Jorge têm sido ótimos. Me sinto
                    à vontade para compartilhar e sempre recebo feedbacks que
                    realmente agregam. Super indico.”
                  </p>
                  <p className="text-xs font-semibold text-primary">Thamires</p>
                </article>

                <article className="rounded-2xl border border-border/40 bg-secondary/10 p-5">
                  <div className="mb-2.5 flex gap-0.5 text-accent">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={13} fill="currentColor" />
                    ))}
                  </div>
                  <p className="mb-3 text-sm leading-relaxed text-foreground/80">
                    “Um profissional empático, responsável e competente. Ele
                    transforma a sessão em um espaço seguro e acolhedor.”
                  </p>
                  <p className="text-xs font-semibold text-primary">Renato</p>
                </article>

                <article className="rounded-2xl border border-border/40 bg-secondary/10 p-5">
                  <div className="mb-2.5 flex gap-0.5 text-accent">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={13} fill="currentColor" />
                    ))}
                  </div>
                  <p className="mb-3 text-sm leading-relaxed text-foreground/80">
                    “Desde que comecei a terapia, tenho experimentado um
                    progresso significativo. Sua empatia e compreensão foram
                    fundamentais para eu me sentir confortável.”
                  </p>
                  <p className="text-xs font-semibold text-primary">Alberto</p>
                </article>

                <article className="rounded-2xl border border-border/40 bg-secondary/10 p-5">
                  <div className="mb-2.5 flex gap-0.5 text-accent">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={13} fill="currentColor" />
                    ))}
                  </div>
                  <p className="mb-3 text-sm leading-relaxed text-foreground/80">
                    “Já faço acompanhamento há algum tempo e a evolução é
                    realmente perceptível e gratificante.”
                  </p>
                  <p className="text-xs font-semibold text-primary">Ronaldo</p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* CTA INTERMEDIÁRIO */}
        <section className="bg-secondary/25 py-11 md:py-14">
          <div className="container">
            <div className="mx-auto max-w-lg text-center">
              <h2 className="mb-3 text-2xl md:text-3xl">
                Talvez o próximo passo seja falar.
              </h2>
              <p className="mb-6 text-base text-foreground/70">
                Se algo aqui se aproxima do que você vive, podemos conversar.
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
        <section id="trabalho" className="bg-white py-12 md:py-16">
          <div className="container">
            <div className="mx-auto max-w-3xl">
              <div className="mb-8 text-center">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  O trabalho
                </span>
                <h2 className="text-2xl md:text-3xl">
                  Mais do que encontrar um rótulo
                </h2>
              </div>

              <div className="space-y-5 text-base leading-relaxed text-foreground/85 md:text-lg">
                <p>
                  Muitas pessoas chegam buscando um psicólogo online para
                  relacionamento tóxico ou abusivo depois de viver controle,
                  desvalorização e a dificuldade de se afastar. Outras procuram
                  ajuda porque os mesmos padrões se repetem.
                </p>

                <div className="border-l-4 border-primary bg-secondary/20 px-5 py-4">
                  <p className="mb-0 text-center font-display text-lg font-semibold leading-snug text-primary md:text-xl">
                    Compreender não é justificar.
                    <br />
                    É reconhecer o que acontece.
                  </p>
                </div>

                <p>
                  A escuta psicanalítica considera a história, os desejos e os
                  efeitos dessas experiências. Sem reduzir a pessoa a um
                  diagnóstico e sem transformar a outra em um rótulo definitivo.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* DEPENDÊNCIA EMOCIONAL */}
        <section className="bg-background py-12 md:py-14">
          <div className="container">
            <div className="mx-auto max-w-3xl">
              <div className="mb-7 text-center">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Dependência emocional
                </span>
                <h2 className="text-2xl md:text-3xl">
                  Quando a relação ocupa espaço demais
                </h2>
              </div>

              <div className="space-y-5 text-base leading-relaxed text-foreground/85 md:text-lg">
                <p>
                  Quem busca um psicólogo online para dependência emocional
                  costuma lidar com medo de perder o outro, necessidade constante
                  de aprovação ou dificuldade de dizer não. A psicoterapia
                  investiga o que esse vínculo sustenta e por que certos padrões
                  continuam.
                </p>

                <div className="border-l-4 border-accent bg-white px-5 py-4 shadow-sm">
                  <p className="mb-0 text-center font-display text-lg font-semibold leading-snug text-primary md:text-xl">
                    O objetivo não é impor uma decisão.
                    <br />
                    É ampliar as possibilidades de escolha.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NARCISISMO + EXPERIÊNCIAS DIFÍCEIS */}
        <section className="bg-white py-12 md:py-14">
          <div className="container">
            <div className="mx-auto max-w-3xl space-y-10">
              <div>
                <div className="mb-5 text-center">
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                    Relações e narcisismo
                  </span>
                  <h2 className="text-2xl md:text-3xl">
                    Comportamentos não são diagnósticos
                  </h2>
                </div>
                <p className="text-base leading-relaxed text-foreground/85 md:text-lg">
                  Algumas pessoas procuram um psicólogo online para narcisismo
                  após relações marcadas por controle, desvalorização ou
                  instabilidade. Comportamentos narcisistas podem aparecer em
                  diferentes contextos e, sozinhos, não permitem concluir a
                  existência de um transtorno. O foco é a experiência de quem
                  busca ajuda, não diagnosticar terceiros.
                </p>
              </div>

              <div>
                <div className="mb-5 text-center">
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                    Experiências difíceis
                  </span>
                  <h2 className="text-2xl md:text-3xl">
                    Algumas marcas continuam presentes
                  </h2>
                </div>
                <p className="text-base leading-relaxed text-foreground/85 md:text-lg">
                  Violência, abuso, abandono e outras experiências difíceis
                  podem continuar influenciando a forma de se relacionar. Quem
                  procura um psicólogo online para trauma encontra um espaço
                  para falar sobre isso com respeito aos próprios limites e ao
                  tempo de cada processo.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-background py-12 md:py-16">
          <div className="container">
            <div className="mx-auto max-w-3xl">
              <div className="mb-8 text-center">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Perguntas frequentes
                </span>
                <h2 className="text-2xl md:text-3xl">Antes de agendar</h2>
              </div>

              <div className="space-y-3">
                {[
                  {
                    q: "Qual é a abordagem utilizada?",
                    a: "A escuta é baseada na psicanálise e considera a história, os conflitos e os padrões de cada pessoa.",
                  },
                  {
                    q: "Você faz diagnóstico de narcisismo?",
                    a: "Não diagnostico terceiros. Comportamentos narcisistas podem aparecer em diferentes relações e não confirmam, sozinhos, um transtorno de personalidade.",
                  },
                  {
                    q: "Você atende casais?",
                    a: "Sim. O atendimento pode ser individual ou para casais. No trabalho conjunto, é importante que todos desejem participar.",
                  },
                  {
                    q: "Como são as sessões?",
                    a: "As sessões têm 50 minutos e acontecem online via Google Meet. A frequência é combinada conforme a demanda.",
                  },
                  {
                    q: "As sessões são sigilosas?",
                    a: "Sim. Todo o conteúdo é protegido pelo sigilo profissional, inclusive no atendimento online.",
                  },
                  {
                    q: "E se eu não me sentir à vontade?",
                    a: "O primeiro contato serve para verificarmos se o atendimento faz sentido para o seu momento. Não há obrigação de continuar.",
                  },
                  {
                    q: "Você atende situações urgentes?",
                    a: "Podemos avaliar atendimentos pontuais conforme disponibilidade. Em risco imediato, procure a emergência da sua região.",
                  },
                ].map((item, i) => (
                  <details
                    key={i}
                    className="group rounded-xl border border-border/40 bg-white p-5 shadow-sm"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold leading-snug text-primary md:text-lg">
                      <span>{item.q}</span>
                      <span className="shrink-0 text-2xl font-light text-accent transition-transform duration-300 group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <div className="mt-3 border-t border-border/20 pt-3 text-sm leading-relaxed text-foreground/75 md:text-base">
                      <p className="mb-0">{item.a}</p>
                    </div>
                  </details>
                ))}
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
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Atendimento online
                </span>
                <h2 className="text-2xl text-white md:text-3xl">
                  Vamos conversar?
                </h2>
                <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-primary-foreground/70 md:text-base">
                  Escolha o melhor caminho: agendar um horário, tirar dúvidas ou
                  solicitar atendimento imediato.
                </p>
              </div>

              <div className="grid gap-6 rounded-2xl border border-white/10 bg-white/5 p-5 shadow-2xl md:p-8 lg:grid-cols-2 lg:gap-10">
                <div className="flex flex-col justify-center">
                  <ul className="space-y-3.5 text-sm md:text-base">
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-primary">
                        ✓
                      </span>
                      <span className="text-primary-foreground/90">
                        Sessões individuais e para casais
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-primary">
                        ✓
                      </span>
                      <span className="text-primary-foreground/90">
                        Sessões de 50 minutos via Google Meet
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-primary">
                        ✓
                      </span>
                      <span className="text-primary-foreground/90">
                        Base psicanalítica, sem protocolo rígido
                      </span>
                    </li>
                  </ul>
                </div>

                <div
                  id="valor-agendamento"
                  className="flex flex-col items-center justify-center rounded-xl bg-white p-6 text-center shadow-xl md:p-7"
                >
                  <span className="mb-3 inline-flex rounded-full border border-accent/25 bg-accent/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-accent">
                    Atendimento online
                  </span>

                  <h3 className="mb-2 font-display text-xl font-semibold text-primary">
                    Consulte a disponibilidade
                  </h3>

                  <p className="mb-4 max-w-xs text-sm leading-relaxed text-foreground/65">
                    Sem compromisso. O primeiro contato serve para entender sua
                    demanda.
                  </p>

                  <p className="mb-5 text-sm text-foreground/80">
                    Valor da sessão: <strong>R$ 130</strong>
                  </p>

                  <button
                    onClick={handleContactClick}
                    className="w-full rounded-md bg-primary px-5 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-colors duration-300 hover:bg-accent hover:text-primary"
                  >
                    Consultar disponibilidade
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-border bg-background py-8">
        <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="text-center md:text-left">
            <p className="text-xs font-semibold uppercase tracking-widest text-foreground/70">
              Jorge Dias — Psicólogo
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              CRP 08/31462 · Atendimento psicológico online
            </p>
            <p className="mt-1.5 text-[10px] uppercase tracking-widest text-muted-foreground">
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
        <MessageCircle size={24} fill="currentColor" />
        <span className="absolute right-full top-1/2 mr-4 hidden -translate-y-1/2 whitespace-nowrap rounded bg-primary px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100 md:block">
          Consultar disponibilidade
        </span>
      </button>
    </div>
  );
}
