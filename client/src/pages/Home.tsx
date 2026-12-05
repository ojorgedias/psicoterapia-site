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
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [, setLocation] = useLocation();

  useEffect(() => {
    document.title =
      "Atendimento psicológico online para relações e dependência emocional | Jorge Dias";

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
    { name: "Sobre Jorge Dias", href: "#profissional" },
    { name: "Atendimento", href: "#clinica" },
  ];

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setLocation("/obrigado");
  };

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById("clinica")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="selection:bg-accent/30 selection:text-primary">
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md py-3 shadow-sm"
            : "bg-transparent py-5 md:py-6"
        }`}
      >
        <nav className="container flex items-center justify-between gap-6">
          <Link
            href="/"
            className="max-w-[260px] font-display text-base md:max-w-none md:text-xl font-bold tracking-tighter text-primary"
          >
            Jorge Dias{" "}
            <span className="font-normal opacity-70">
              — Atendimento psicológico online
            </span>
          </Link>

          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="nav-link">
                {link.name}
              </a>
            ))}
          </div>

          <button
            className="shrink-0 text-primary md:hidden"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Abrir menu"
          >
            <Menu size={24} />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] flex flex-col bg-background p-8"
          >
            <div className="mb-10 flex justify-end">
              <button
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Fechar menu"
              >
                <X size={28} />
              </button>
            </div>

            <div className="flex flex-col gap-7">
              {navLinks.map((link) => (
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

            <div className="mt-auto border-t border-border/50 pt-6">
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
        <section className="relative flex min-h-[84svh] items-end overflow-hidden bg-background pb-14 pt-32 lg:min-h-[82vh] lg:items-center lg:pb-0 lg:pt-16">
          <div className="absolute inset-0 z-0 lg:hidden">
            <img
              src="jorge-background.webp"
              alt="Jorge Dias, psicólogo"
              fetchPriority="high"
              decoding="sync"
              className="h-full w-full object-cover object-top"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/60 to-black/90" />
          </div>

          <div className="container relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.18em] text-white/80 lg:text-accent">
                Atendimento psicológico online
              </span>

              <h1 className="mb-6 max-w-2xl font-display text-white lg:text-foreground">
                Relações podem produzir sofrimento.{" "}
                <span className="italic">A psicoterapia pode ajudar a compreendê-lo.</span>
              </h1>

              <p className="mb-5 max-w-xl font-serif text-lg leading-relaxed text-white/90 md:text-xl lg:text-accent">
                Psicoterapia de base psicanalítica para pessoas e casais que
                desejam investigar relações tóxicas, relações abusivas,
                dependência emocional e conflitos que continuam se repetindo.
              </p>

              <p className="mb-7 text-sm text-white/75 lg:text-foreground/70">
                Jorge Dias — Psicólogo | CRP 08/31462
              </p>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="#clinica"
                  onClick={scrollToContact}
                  className="btn-high-ticket !bg-white !text-black shadow-2xl hover:!bg-gray-200 lg:!bg-primary lg:!text-primary-foreground lg:hover:!bg-accent lg:hover:!text-primary"
                >
                  Consultar disponibilidade
                </a>

                <a
                  href="#trabalho"
                  className="inline-flex items-center justify-center rounded-md border border-white/40 px-6 py-4 text-center text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white/10 lg:border-primary/30 lg:text-primary"
                >
                  Conhecer o processo
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative mx-auto hidden aspect-[4/5] w-full max-w-md overflow-hidden bg-secondary shadow-2xl lg:block"
            >
              <img
                src="jorge-background.webp"
                alt="Jorge Dias, psicólogo clínico"
                fetchPriority="high"
                decoding="sync"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-primary/5" />
            </motion.div>
          </div>
        </section>

        {/* INTRODUÇÃO */}
        <section className="bg-white py-14 md:py-20">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Um espaço para investigar o que se repete
              </span>

              <h2 className="mb-6">
                Nem sempre sabemos por que escolhemos, permanecemos ou repetimos
                determinadas relações.
              </h2>

              <p className="text-lg leading-relaxed text-foreground/80 md:text-xl">
                A psicoterapia oferece um espaço de escuta para falar sobre
                conflitos, desejos, perdas, limites e formas de se relacionar.
              </p>

              <p className="mt-5 text-lg leading-relaxed text-foreground/80 md:text-xl">
                O trabalho não parte de respostas prontas. A partir da fala, é
                possível investigar a história de cada pessoa e construir novas
                possibilidades de compreensão e escolha.
              </p>
            </div>
          </div>
        </section>

        {/* TRABALHO */}
        <section id="trabalho" className="bg-background py-14 md:py-20">
          <div className="container">
            <div className="mx-auto max-w-3xl">
              <div className="mb-12 text-center">
                <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  O trabalho terapêutico
                </span>

                <h2>Para além do nome que se dá ao problema</h2>
              </div>

              <div className="space-y-7 text-lg leading-relaxed text-foreground/90 md:text-xl">
                <p>
                  Muitas pessoas chegam procurando um{" "}
                  <strong>psicólogo online para relacionamento tóxico</strong>{" "}
                  ou um psicólogo online para relações tóxicas. Em geral, estão
                  tentando compreender uma experiência que se tornou confusa,
                  desgastante ou difícil de interromper.
                </p>

                <p>
                  Outras procuram um{" "}
                  <strong>psicólogo online para relacionamento abusivo</strong>{" "}
                  ou terapia online para relações abusivas depois de viverem
                  situações de desrespeito, controle, violência ou
                  desorganização emocional.
                </p>

                <p>
                  O sofrimento é real, mas a compreensão não precisa se limitar
                  a definir quem está certo, quem está errado ou qual rótulo
                  deve ser aplicado ao outro.
                </p>

                <div className="border-l-4 border-primary bg-white/70 p-6 shadow-sm md:p-8">
                  <p className="mb-0 text-center font-display text-xl font-semibold text-primary md:text-2xl">
                    Compreender não significa justificar a violência. Significa
                    criar condições para reconhecer o que está acontecendo.
                  </p>
                </div>

                <p>
                  Com uma escuta de base psicanalítica, o trabalho pode
                  investigar os lugares ocupados na relação, o que se repete,
                  o que se deseja, o que se teme perder e quais conflitos
                  continuam produzindo efeitos.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PARA QUEM É */}
        <section id="para-quem" className="bg-white py-14 md:py-20">
          <div className="container">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Para quem é o atendimento
                </span>

                <h2>O processo pode ser individual ou para casais</h2>

                <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-foreground/75">
                  Você não precisa chegar com uma explicação pronta. O primeiro
                  passo é encontrar um espaço para falar sobre o que está
                  acontecendo.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <article className="rounded-2xl border border-border/50 bg-secondary/20 p-7 shadow-sm md:p-9">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-full bg-primary p-3 text-primary-foreground">
                      <Users size={22} />
                    </div>

                    <h3 className="font-display text-2xl font-semibold text-primary">
                      Atendimento individual
                    </h3>
                  </div>

                  <p className="mb-5 text-lg leading-relaxed text-foreground/85">
                    Para quem vive conflitos relacionais, dependência emocional,
                    dificuldade de se afastar ou repetição de padrões.
                  </p>

                  <ul className="space-y-3 text-base leading-relaxed text-foreground/75">
                    <li>• Relações tóxicas ou abusivas;</li>
                    <li>• Dependência emocional;</li>
                    <li>• Dificuldade de estabelecer limites;</li>
                    <li>• Medo de ficar sozinho;</li>
                    <li>• Experiências traumáticas e suas marcas;</li>
                    <li>• Conflitos que continuam se repetindo.</li>
                  </ul>
                </article>

                <article className="rounded-2xl border border-border/50 bg-secondary/20 p-7 shadow-sm md:p-9">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-full bg-accent p-3 text-primary">
                      <Users size={22} />
                    </div>

                    <h3 className="font-display text-2xl font-semibold text-primary">
                      Atendimento para casais
                    </h3>
                  </div>

                  <p className="mb-5 text-lg leading-relaxed text-foreground/85">
                    Para casais que desejam compreender a dinâmica da relação e
                    participar de um processo de escuta conjunta.
                  </p>

                  <ul className="space-y-3 text-base leading-relaxed text-foreground/75">
                    <li>• Conflitos persistentes;</li>
                    <li>• Dificuldade de comunicação;</li>
                    <li>• Ciúmes e inseguranças;</li>
                    <li>• Distanciamento emocional;</li>
                    <li>• Ressentimentos e impasses;</li>
                    <li>• Decisões sobre a continuidade da relação.</li>
                  </ul>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* DEPENDÊNCIA EMOCIONAL */}
        <section className="bg-secondary/25 py-14 md:py-20">
          <div className="container">
            <div className="mx-auto max-w-3xl">
              <span className="mb-4 block text-center text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Dependência emocional e autonomia
              </span>

              <h2 className="mb-8 text-center">
                Quando uma relação começa a ocupar espaço demais
              </h2>

              <div className="space-y-6 text-lg leading-relaxed text-foreground/90 md:text-xl">
                <p>
                  A dependência emocional pode aparecer como medo intenso de
                  perder o outro, necessidade constante de confirmação,
                  dificuldade de dizer não ou sensação de que a própria vida
                  depende da relação.
                </p>

                <p>
                  Por isso, quem busca um{" "}
                  <strong>psicólogo online para dependência emocional</strong>{" "}
                  ou um psicólogo para dependência emocional nem sempre procura
                  apenas uma técnica para se afastar.
                </p>

                <p>
                  Muitas vezes, é necessário compreender o que esse vínculo
                  representa, como ele se relaciona com a história da pessoa e
                  por que determinadas posições continuam sendo ocupadas.
                </p>

                <div className="border-l-4 border-accent bg-white/70 p-6 shadow-sm md:p-8">
                  <p className="mb-0 text-center font-display text-xl font-semibold text-primary md:text-2xl">
                    O objetivo não é impor uma decisão. É ampliar as
                    possibilidades de escolha.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NARCISISMO E TRANSTORNOS */}
        <section className="bg-white py-14 md:py-20">
          <div className="container">
            <div className="mx-auto max-w-3xl">
              <span className="mb-4 block text-center text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Relações, narcisismo e sofrimento
              </span>

              <h2 className="mb-8 text-center">
                Comportamentos tóxicos não dependem de um diagnóstico
              </h2>

              <div className="space-y-6 text-lg leading-relaxed text-foreground/90 md:text-xl">
                <p>
                  Algumas pessoas chegam procurando um{" "}
                  <strong>psicólogo online para narcisismo</strong> depois de
                  uma relação marcada por controle, desvalorização,
                  instabilidade ou dificuldade de reconhecer o outro.
                </p>

                <p>
                  Comportamentos narcisistas podem aparecer em diferentes
                  relações e contextos. Eles não permitem, por si só, concluir
                  que existe um transtorno de personalidade.
                </p>

                <p>
                  Uma suspeita ou um diagnóstico também não explica sozinho
                  toda a história de uma relação. O trabalho terapêutico pode
                  se concentrar nos comportamentos, nos efeitos produzidos e na
                  posição que cada pessoa ocupa na dinâmica.
                </p>

                <p>
                  O atendimento não tem como objetivo diagnosticar alguém que
                  não está em terapia. Também não busca transformar o outro em
                  um rótulo. A proposta é compreender a experiência de quem
                  procura ajuda e investigar o que pode ser elaborado.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TRAUMA */}
        <section className="bg-background py-14 md:py-20">
          <div className="container">
            <div className="mx-auto max-w-3xl">
              <span className="mb-4 block text-center text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Experiências traumáticas
              </span>

              <h2 className="mb-8 text-center">
                Algumas experiências continuam produzindo efeitos
              </h2>

              <div className="space-y-6 text-lg leading-relaxed text-foreground/90 md:text-xl">
                <p>
                  Quem procura um{" "}
                  <strong>psicólogo online para trauma</strong> pode estar
                  lidando com marcas de violência, abuso, abandono ou relações
                  profundamente desorganizadoras.
                </p>

                <p>
                  O trauma psicológico não precisa ser tratado como uma
                  identidade. Ele pode ser elaborado dentro de um processo
                  cuidadoso, respeitando os limites e o tempo de cada pessoa.
                </p>

                <p>
                  A psicoterapia não promete apagar o que aconteceu. Ela pode
                  oferecer um espaço para que a experiência seja colocada em
                  palavras e possa encontrar novos sentidos.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* COMO FUNCIONA */}
        <section className="bg-white py-14 md:py-20">
          <div className="container">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Como funciona
                </span>

                <h2>Uma escuta orientada pela singularidade de cada processo</h2>
              </div>

              <div className="grid gap-5 md:grid-cols-3">
                <div className="rounded-2xl border border-border/50 bg-secondary/20 p-6">
                  <ShieldCheck className="mb-4 text-accent" size={28} />
                  <h3 className="mb-3 font-display text-xl font-semibold text-primary">
                    Escuta clínica
                  </h3>
                  <p className="text-base leading-relaxed text-foreground/75">
                    Um espaço reservado para falar sobre sua história, seus
                    conflitos e suas relações.
                  </p>
                </div>

                <div className="rounded-2xl border border-border/50 bg-secondary/20 p-6">
                  <Video className="mb-4 text-accent" size={28} />
                  <h3 className="mb-3 font-display text-xl font-semibold text-primary">
                    Atendimento online
                  </h3>
                  <p className="text-base leading-relaxed text-foreground/75">
                    Sessões individuais ou para casais, realizadas online via
                    Google Meet.
                  </p>
                </div>

                <div className="rounded-2xl border border-border/50 bg-secondary/20 p-6">
                  <Brain className="mb-4 text-accent" size={28} />
                  <h3 className="mb-3 font-display text-xl font-semibold text-primary">
                    Base psicanalítica
                  </h3>
                  <p className="text-base leading-relaxed text-foreground/75">
                    O processo investiga desejos, conflitos, repetições e os
                    sentidos presentes na experiência de cada pessoa.
                  </p>
                </div>
              </div>

              <div className="mx-auto mt-10 max-w-3xl space-y-6 text-lg leading-relaxed text-foreground/90 md:text-xl">
                <p>
                  As sessões têm aproximadamente 50 minutos. O processo não
                  segue um protocolo rígido, mas possui um enquadre e uma
                  direção clínica.
                </p>

                <p>
                  O primeiro contato serve para compreender a demanda,
                  esclarecer dúvidas e verificar se o atendimento é adequado
                  para o momento.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA INTERMEDIÁRIO */}
        <section className="bg-secondary/25 py-14 md:py-16">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="mb-5">
                Talvez o próximo passo seja poder falar sobre isso
              </h2>

              <p className="mb-8 text-lg leading-relaxed text-foreground/75">
                Se alguma dessas questões se aproxima do que você está vivendo,
                entre em contato para conhecer o atendimento.
              </p>

              <a
                href="#clinica"
                onClick={scrollToContact}
                className="inline-flex w-full items-center justify-center rounded-md bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-lg transition-colors hover:bg-accent hover:text-primary sm:w-auto"
              >
                Conhecer o atendimento
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-white py-14 md:py-20">
          <div className="container">
            <div className="mx-auto max-w-3xl">
              <div className="mb-10 text-center">
                <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Perguntas frequentes
                </span>

                <h2>Antes de agendar</h2>
              </div>

              <div className="space-y-4">
                <details className="group rounded-2xl border border-border/40 bg-white p-5 shadow-sm md:p-7">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-semibold text-primary md:text-2xl">
                    <span>Qual é a abordagem utilizada?</span>
                    <span className="shrink-0 text-3xl font-light text-accent transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <div className="mt-5 border-t border-border/20 pt-5 text-lg leading-relaxed text-foreground/85">
                    <p className="mb-0">
                      O atendimento é realizado com base psicanalítica. A
                      escuta parte da fala e investiga conflitos, desejos,
                      repetições e os sentidos que aparecem na história de
                      cada pessoa.
                    </p>
                  </div>
                </details>

                <details className="group rounded-2xl border border-border/40 bg-white p-5 shadow-sm md:p-7">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-semibold text-primary md:text-2xl">
                    <span>Você faz diagnóstico de narcisismo?</span>
                    <span className="shrink-0 text-3xl font-light text-accent transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <div className="mt-5 border-t border-border/20 pt-5 text-lg leading-relaxed text-foreground/85">
                    <p className="mb-4">
                      A psicoterapia não é utilizada para diagnosticar uma
                      pessoa que não está em atendimento. Comportamentos
                      narcisistas podem aparecer em diferentes relações e não
                      permitem concluir, sozinhos, que exista um transtorno de
                      personalidade.
                    </p>

                    <p className="mb-0">
                      O trabalho pode se concentrar nos comportamentos, nos
                      efeitos produzidos e na experiência de quem procura ajuda.
                    </p>
                  </div>
                </details>

                <details className="group rounded-2xl border border-border/40 bg-white p-5 shadow-sm md:p-7">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-semibold text-primary md:text-2xl">
                    <span>Você atende casais?</span>
                    <span className="shrink-0 text-3xl font-light text-accent transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <div className="mt-5 border-t border-border/20 pt-5 text-lg leading-relaxed text-foreground/85">
                    <p className="mb-0">
                      Sim. O atendimento pode ser individual ou para casais.
                      No trabalho com casais, é importante que os envolvidos
                      tenham interesse em participar do processo. A terapia
                      não deve ser imposta a uma pessoa que não deseja estar
                      em atendimento.
                    </p>
                  </div>
                </details>

                <details className="group rounded-2xl border border-border/40 bg-white p-5 shadow-sm md:p-7">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-semibold text-primary md:text-2xl">
                    <span>Como são as sessões?</span>
                    <span className="shrink-0 text-3xl font-light text-accent transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <div className="mt-5 border-t border-border/20 pt-5 text-lg leading-relaxed text-foreground/85">
                    <p className="mb-4">
                      As sessões têm aproximadamente 50 minutos e são
                      realizadas online, via Google Meet.
                    </p>

                    <p className="mb-0">
                      A frequência e o enquadre são combinados de acordo com a
                      demanda e com as possibilidades do processo.
                    </p>
                  </div>
                </details>

                <details className="group rounded-2xl border border-border/40 bg-white p-5 shadow-sm md:p-7">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-semibold text-primary md:text-2xl">
                    <span>O processo é rápido?</span>
                    <span className="shrink-0 text-3xl font-light text-accent transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <div className="mt-5 border-t border-border/20 pt-5 text-lg leading-relaxed text-foreground/85">
                    <p className="mb-0">
                      Cada processo possui um tempo próprio. A psicoterapia
                      não oferece uma promessa de transformação imediata. O
                      trabalho se desenvolve a partir da demanda, da relação
                      terapêutica e do que pode ser elaborado ao longo do
                      tempo.
                    </p>
                  </div>
                </details>

                <details className="group rounded-2xl border border-border/40 bg-white p-5 shadow-sm md:p-7">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-semibold text-primary md:text-2xl">
                    <span>Você atende situações urgentes?</span>
                    <span className="shrink-0 text-3xl font-light text-accent transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <div className="mt-5 border-t border-border/20 pt-5 text-lg leading-relaxed text-foreground/85">
                    <p className="mb-0">
                      Além do acompanhamento psicológico, podem ser avaliadas
                      possibilidades de atendimento pontual conforme a
                      necessidade e a disponibilidade. Em situações de
                      emergência ou risco imediato, procure os serviços de
                      emergência da sua região.
                    </p>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </section>

        {/* PROFISSIONAL */}
        <section id="profissional" className="bg-white pb-14 md:pb-20">
          <div className="container">
            <div className="mx-auto max-w-5xl">
              <div className="mb-10 text-center">
                <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Sobre o profissional
                </span>

                <h2>Conheça Jorge Dias</h2>
              </div>

              <div className="grid items-center gap-8 rounded-2xl border border-border/40 bg-secondary/20 p-7 shadow-sm md:grid-cols-12 md:gap-10 md:p-12">
                <div className="flex justify-center md:col-span-4">
                  <div className="relative h-52 w-52 overflow-hidden rounded-full border-4 border-white shadow-lg md:h-64 md:w-full md:rounded-xl">
                    <img
                      src="jorge-background.webp"
                      alt="Jorge Dias, psicólogo clínico"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="space-y-6 md:col-span-8">
                  <div>
                    <h3 className="mb-2 font-display text-3xl font-semibold text-primary">
                      Jorge Dias
                    </h3>

                    <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                      Psicólogo — CRP 08/31462
                    </p>
                  </div>

                  <div className="space-y-4 text-lg leading-relaxed text-foreground/80">
                    <p>
                      Realizo atendimento psicológico online para adultos e
                      casais, com base psicanalítica.
                    </p>

                    <p>
                      O trabalho contempla questões relacionadas a relações
                      tóxicas, relações abusivas, dependência emocional,
                      conflitos conjugais, repetição de padrões e experiências
                      que continuam produzindo efeitos.
                    </p>

                    <p>
                      A condução é feita com sigilo, escuta clínica e respeito
                      à singularidade de cada processo.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="flex items-start gap-3 rounded-lg border border-border/50 bg-white p-4">
                      <GraduationCap
                        className="mt-0.5 shrink-0 text-accent"
                        size={22}
                      />
                      <span className="text-sm font-semibold leading-relaxed text-foreground/85">
                        Graduação em Psicologia pela Universidade Estadual de
                        Londrina
                      </span>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg border border-border/50 bg-white p-4">
                      <Award
                        className="mt-0.5 shrink-0 text-accent"
                        size={22}
                      />
                      <span className="text-sm font-semibold leading-relaxed text-foreground/85">
                        Pós-graduação em Transtornos de Personalidade
                      </span>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg border border-border/50 bg-white p-4">
                      <Brain
                        className="mt-0.5 shrink-0 text-accent"
                        size={22}
                      />
                      <span className="text-sm font-semibold leading-relaxed text-foreground/85">
                        Pós-graduação em Neuropsicologia
                      </span>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg border border-border/50 bg-white p-4">
                      <BookOpen
                        className="mt-0.5 shrink-0 text-accent"
                        size={22}
                      />
                      <span className="text-sm font-semibold leading-relaxed text-foreground/85">
                        Pós-graduação em Existencialismo
                      </span>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg border border-border/50 bg-white p-4 sm:col-span-2">
                      <Clock
                        className="mt-0.5 shrink-0 text-accent"
                        size={22}
                      />
                      <span className="text-sm font-semibold leading-relaxed text-foreground/85">
                        Mais de 3.000 horas de atendimento clínico
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ATENDIMENTO */}
        <section
          id="clinica"
          className="bg-primary py-14 text-primary-foreground md:py-20"
        >
          <div className="container">
            <div className="mx-auto max-w-5xl">
              <div className="mb-10 text-center">
                <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Atendimento psicológico online
                </span>

                <h2 className="text-white">O próximo passo pode ser simples</h2>

                <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-primary-foreground/75">
                  Entre em contato para esclarecer suas dúvidas e verificar a
                  disponibilidade para um atendimento individual ou para casais.
                </p>
              </div>

              <div className="grid items-stretch gap-8 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-2xl md:p-10 lg:grid-cols-2 lg:gap-12">
                <div className="flex flex-col justify-center">
                  <ul className="space-y-5 text-base md:text-lg">
                    <li className="flex items-start gap-4">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-primary">
                        ✓
                      </span>
                      <span className="text-primary-foreground/90">
                        Sessões individuais e para casais
                      </span>
                    </li>

                    <li className="flex items-start gap-4">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-primary">
                        ✓
                      </span>
                      <span className="text-primary-foreground/90">
                        Sessões de aproximadamente 50 minutos
                      </span>
                    </li>

                    <li className="flex items-start gap-4">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-primary">
                        ✓
                      </span>
                      <span className="text-primary-foreground/90">
                        Atendimento 100% online via Google Meet
                      </span>
                    </li>

                    <li className="flex items-start gap-4">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-primary">
                        ✓
                      </span>
                      <span className="text-primary-foreground/90">
                        Valor: <strong>R$ 130 por sessão</strong>
                      </span>
                    </li>
                  </ul>

                  <p className="mt-8 text-sm leading-relaxed text-primary-foreground/65 md:text-base">
                    O primeiro contato ajuda a compreender a demanda e
                    verificar se o atendimento é adequado para o momento.
                  </p>
                </div>

                <div
                  id="valor-agendamento"
                  className="flex h-full flex-col items-center justify-center rounded-xl bg-white p-7 text-center shadow-xl md:p-9"
                >
                  <span className="mb-5 inline-flex items-center rounded-full border border-accent/25 bg-accent/15 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-accent md:text-xs">
                    Atendimento online
                  </span>

                  <h3 className="mb-3 font-display text-2xl font-semibold text-primary">
                    Consulte a disponibilidade
                  </h3>

                  <p className="mb-7 max-w-xs text-sm leading-relaxed text-foreground/65">
                    Fale sobre sua demanda e receba informações sobre o
                    processo de atendimento.
                  </p>

                  <p className="mb-7 text-base text-foreground/80">
                    Valor da sessão: <strong>R$ 130</strong>
                  </p>

                  <button
                    onClick={handleContactClick}
                    className="w-full rounded-md bg-primary px-6 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-colors duration-300 hover:bg-accent hover:text-primary"
                  >
                    Consultar disponibilidade
                  </button>

                  <p className="mt-4 text-xs italic text-foreground/50">
                    Agendamento direto via WhatsApp.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background py-10">
        <div className="container flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <p className="text-xs font-semibold uppercase tracking-widest text-foreground/70">
              Jorge Dias — Psicólogo
            </p>

            <p className="mt-2 text-xs text-muted-foreground">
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

      <button
        onClick={(e) => {
          e.preventDefault();

          document
            .getElementById("valor-agendamento")
            ?.scrollIntoView({ behavior: "smooth", block: "center" });
        }}
        className="fixed bottom-5 right-5 z-[100] rounded-full bg-primary p-4 text-primary-foreground shadow-2xl transition-transform hover:scale-110 md:bottom-8 md:right-8"
        aria-label="Ver valor e agendar"
      >
        <MessageCircle size={26} fill="currentColor" />

        <span className="absolute right-full top-1/2 mr-4 hidden -translate-y-1/2 whitespace-nowrap rounded bg-primary px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100 md:block">
          Ver valor e agendar
        </span>
      </button>
    </div>
  );
}
