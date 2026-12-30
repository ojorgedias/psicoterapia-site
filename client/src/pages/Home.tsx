import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, MessageCircle, Star } from "lucide-react";

const navLinks = [
  ["O que trabalho", "#situacoes"],
  ["Como funciona", "#como-funciona"],
  ["Sobre mim", "#profissional"],
  ["Atendimento", "#clinica"],
];

const areas = [
  {
    tag: "Amor",
    title: "Relacionamento amoroso",
    phrase: "“Sei que me faz mal, mas não consigo sair.”",
    items: ["Dependência emocional", "Relacionamento tóxico ou abusivo", "Ciúmes, controle e medo de abandono", "Término que continua na cabeça"],
  },
  {
    tag: "Família",
    title: "Relações familiares",
    phrase: "“Digo não e me sinto a pior pessoa do mundo.”",
    items: ["Culpa e cobrança", "Controle disfarçado de cuidado", "Conflitos com pais e irmãos", "Dificuldade de ter a própria vida"],
  },
  {
    tag: "Trabalho e outros vínculos",
    title: "Trabalho e amizades",
    phrase: "“Saio da conversa duvidando do que eu mesmo vi.”",
    items: ["Chefia ou ambiente abusivo", "Manipulação e desvalorização", "Dificuldade de impor limites", "Amizades que só pesam"],
  },
];

const testimonials = [
  ["Thamires", "Os meus atendimentos com o Jorge têm sido ótimos. Me sinto à vontade para compartilhar e sempre recebo feedbacks que realmente agregam. Super indico."],
  ["Renato", "Um profissional empático, responsável e competente. Ele transforma a sessão em um espaço seguro e acolhedor."],
  ["Alberto", "Desde que comecei a terapia, tenho experimentado um progresso significativo. Sua empatia e compreensão foram fundamentais para eu me sentir confortável."],
  ["Ronaldo", "Já faço acompanhamento há algum tempo e a evolução é realmente perceptível e gratificante."],
];

const faqs = [
  ["Preciso ter certeza de que a relação é abusiva?", "Não. A dúvida e a confusão já podem ser levadas para a terapia. O objetivo é compreender o que acontece, sem pressa de dar um nome."],
  ["Você vai me dizer para terminar ou me afastar?", "Não. A decisão é sua. A psicoterapia amplia as possibilidades de escolha. Quando há risco, a segurança é tratada como prioridade."],
  ["Você diagnostica narcisismo?", "Não diagnostico terceiros. O foco é a sua experiência e os efeitos que essa relação tem sobre você."],
  ["Qual é a abordagem?", "A escuta é baseada na psicanálise e considera a história, os conflitos e os padrões de cada pessoa."],
  ["Como são as sessões?", "Têm 50 minutos e acontecem online, via Google Meet. A frequência é combinada conforme a demanda."],
  ["As sessões são sigilosas?", "Sim. O conteúdo é protegido pelo sigilo profissional, inclusive no atendimento online."],
  ["Você atende situações urgentes?", "Atendimentos pontuais dependem da disponibilidade. Em risco imediato, procure a emergência da sua região. Ligue 190, 180 (violência contra a mulher) ou 188 (CVV)."],
];

const cta = "inline-flex items-center justify-center rounded-md bg-accent px-6 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-opacity hover:opacity-90";

function Section({ id, label, title, tone = "bg-white", children }: { id?: string; label: string; title: string; tone?: string; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-16 py-12 md:py-16 ${tone}`}>
      <div className="container">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-accent">{label}</span>
            <h2 className="text-2xl md:text-3xl">{title}</h2>
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [, setLocation] = useLocation();

  useEffect(() => {
    document.title = "Psicólogo online para relacionamentos e dependência emocional | Jorge Dias";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", "Psicoterapia online individual para relações problemáticas e confusas: amorosas, familiares e de trabalho. Dependência emocional e limites. Jorge Dias, CRP 08/31462.");
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const solid = scrolled || menu;

  return (
    <div className="home selection:bg-accent/30 selection:text-primary">
      <style>{`.home h1,.home h2,.home h3,.home .font-display{font-family:"DM Sans",Inter,system-ui,sans-serif!important;letter-spacing:-0.01em;font-weight:700}`}</style>
      <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${solid ? "bg-background/95 shadow-sm backdrop-blur-md" : "bg-transparent"}`}>
        <nav className="container flex h-16 items-center justify-between gap-2">
          <Link href="/" className={`font-display text-base font-bold md:text-xl ${solid ? "text-primary" : "text-white"}`}>
            Jorge Dias <span className="font-normal opacity-70">· Psicólogo</span>
          </Link>
          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map(([name, href]) => (
              <a key={href} href={href} className={solid ? "nav-link" : "text-sm text-white/85"}>{name}</a>
            ))}
          </div>
          <button type="button" className={`md:hidden ${solid ? "text-primary" : "text-white"}`} onClick={() => setMenu(!menu)} aria-label={menu ? "Fechar menu" : "Abrir menu"}>
            {menu ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>
        {menu && (
          <div className="container flex flex-col pb-4 md:hidden">
            {navLinks.map(([name, href]) => (
              <a key={href} href={href} onClick={() => setMenu(false)} className="py-3 font-display text-lg font-semibold text-primary">{name}</a>
            ))}
          </div>
        )}
      </header>

      <main>
        <section className="relative overflow-hidden bg-primary text-primary-foreground">
          <picture>
            <source media="(max-width: 767px)" srcSet="jorge-banner-frontal-mobile.webp" />
            <img src="jorge-banner-frontal.webp" alt="Jorge Dias, psicólogo" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-primary/20" />
          <div className="container relative pb-14 pt-28 lg:pb-20 lg:pt-36">
            <div className="max-w-xl">
              <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.16em] text-secondary">Psicoterapia individual online</span>
              <h1 className="mb-3 text-[1.9rem] leading-[1.18] text-primary-foreground sm:text-5xl">
                Muitas vezes nos sentimos presos em relações confusas
              </h1>
              <p className="mb-7 text-lg leading-relaxed text-primary-foreground/90">
                Terapia online com foco em relações difíceis no amor, na família e no trabalho.
              </p>
              <button type="button" onClick={() => goTo("clinica")} className={`${cta} w-full sm:w-auto`}>Agendar sessão online</button>
              <button type="button" onClick={() => goTo("vivencia")} className="mt-3 block w-full rounded-md border border-white/40 px-6 py-4 text-sm font-semibold uppercase tracking-wider text-white sm:ml-3 sm:mt-0 sm:inline-block sm:w-auto">Saber mais</button>
              <p className="mt-6 text-sm text-primary-foreground/60">Jorge Dias, CRP 08/31462</p>
            </div>
          </div>
        </section>

        <Section id="vivencia" label="O que se vive" title="Quando a relação estreita o seu mundo">
          <div className="mx-auto max-w-xl space-y-4 text-left text-base leading-relaxed text-foreground/80 md:text-lg">
            <p>Ninguém existe sozinho. É convivendo com os outros que a gente descobre quem é e quem pode ser.</p>
            <p>Por isso, quando uma relação faz mal, <strong className="text-primary">não dói só a relação</strong>. Muda o jeito de estar no mundo.</p>
            <p>O sono, o trabalho e as amizades começam a girar em torno de um mesmo assunto.</p>
            <p>O corpo fica em alerta antes de uma mensagem. Um silêncio vira uma investigação.</p>
            <p>Aos poucos, o que você sente passa a precisar da confirmação do outro para parecer real.</p>
            <p>E o futuro, que tinha vários caminhos, parece ter sobrado com um só.</p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              ["Angústia", "É um aperto difícil de explicar. Ficar machuca, mas sair assusta. Mesmo nos dias calmos, fica a sensação de que algo está para acontecer."],
              ["Escolhas", "Você sabe que pode escolher, mas toda decisão parece custar caro: o amor, a paz em casa, o emprego ou o lugar no grupo. Então vai adiando."],
              ["Você mesmo", "De tanto se adaptar para evitar conflitos, fica difícil saber o que é vontade sua e o que é medo de decepcionar."],
              ["Sentido", "Você revê conversas e lembranças tentando entender. A pergunta “por que isso aconteceu comigo?” volta, e a história não se fecha."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-xl border border-border/50 border-l-4 border-l-accent bg-background px-4 py-4">
                <p className="mb-0 text-left text-[15px] leading-relaxed text-foreground/75"><strong className="mb-1 block text-base text-primary">{t}</strong>{d}</p>
              </div>
            ))}
          </div>
          <div className="mx-auto mt-8 max-w-xl space-y-4 text-left text-base leading-relaxed text-foreground/80 md:text-lg">
            <p>Na terapia, a gente começa pelo que você vive, do jeito que isso aparece para você.</p>
            <p>Sem encaixar sua história em um rótulo antes de escutar. E sem decidir no seu lugar se é hora de ficar ou de ir.</p>
            <p>O trabalho é olhar para o que se repete, o que você tem aceitado e o que ainda é possível escolher.</p>
          </div>
        </Section>

        <Section id="situacoes" label="O que trabalho" title="Onde a confusão está acontecendo?" tone="bg-background">
          <div className="grid gap-5 md:grid-cols-3">
            {areas.map((a) => (
              <article key={a.tag} className="rounded-2xl border border-border/50 bg-white p-5 shadow-sm">
                <span className="mb-2 inline-block rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">{a.tag}</span>
                <h3 className="mb-2 font-display text-lg font-semibold text-primary">{a.title}</h3>
                <p className="mb-3 border-l-4 border-accent pl-3 text-sm font-medium">{a.phrase}</p>
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-foreground/75">
                  {a.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <blockquote className="mx-auto mt-8 max-w-2xl rounded-2xl bg-primary px-6 py-7 text-center text-xl italic leading-snug text-primary-foreground md:text-2xl" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
            Compreender os limites de uma relação começa em entender seus próprios limites.
          </blockquote>
        </Section>

        <Section id="como-funciona" label="Como funciona" title="Escuta clínica, sem protocolo rígido">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["1. Primeiro contato", "Você conta brevemente o que procura e vemos horários. Sem obrigação de continuar."],
              ["2. Sessões online", "Encontros individuais de 50 minutos pelo Google Meet, com sigilo profissional."],
              ["3. O processo", "Investigamos o que se repete, o que sustenta o sofrimento e que escolhas são possíveis, no seu tempo."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-xl border border-border/50 bg-secondary/15 p-5">
                <h3 className="mb-1 font-display text-base font-semibold text-primary">{t}</h3>
                <p className="text-sm leading-relaxed text-foreground/70">{d}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="profissional" label="Sobre o profissional" title="Jorge Dias" tone="bg-background">
          <div className="grid items-center gap-7 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-12">
            <img src="jorge-hero-clinic-circle.webp" alt="Jorge Dias, psicólogo clínico" loading="lazy" className="mx-auto h-44 w-44 rounded-full object-cover md:col-span-4 md:h-56 md:w-56" />
            <div className="md:col-span-8">
              <div className="mb-4 flex flex-wrap justify-center gap-2 md:justify-start">
                {["CRP 08/31462", "Atendimento online", "Sigilo profissional"].map((b) => (
                  <span key={b} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">{b}</span>
                ))}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["Graduação", "Psicologia pela UEL"],
                  ["Pós-graduações", "Transtornos da Personalidade, Neuropsicologia e Existencialismo"],
                  ["Experiência", "Mais de 3.000 horas de atendimento clínico"],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-xl border border-border/50 bg-secondary/15 p-4 last:sm:col-span-2">
                    <span className="mb-2 inline-block rounded-full bg-accent/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-accent">{k}</span>
                    <p className="mb-0 text-sm font-semibold text-primary">{v}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section label="Depoimentos" title="O que diz quem já passou por aqui">
          <div className="grid gap-4 md:grid-cols-2">
            {testimonials.map(([name, text]) => (
              <article key={name} className="rounded-2xl border border-border/40 bg-secondary/10 p-5">
                <div className="mb-2 flex gap-0.5 text-accent">
                  {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={13} fill="currentColor" />)}
                </div>
                <p className="mb-3 text-sm leading-relaxed">“{text}”</p>
                <p className="text-xs font-semibold text-primary">{name}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section label="Perguntas frequentes" title="Antes de agendar" tone="bg-background">
          <div className="space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="rounded-xl border border-border/40 bg-white p-5">
                <summary className="cursor-pointer font-display font-semibold text-primary">{q}</summary>
                <p className="mb-0 mt-3 text-sm leading-relaxed text-foreground/75">{a}</p>
              </details>
            ))}
          </div>
        </Section>

        <section id="clinica" className="scroll-mt-16 bg-primary py-14 text-primary-foreground">
          <div className="container">
            <div className="mx-auto max-w-md rounded-2xl bg-white p-7 text-center text-foreground shadow-xl">
              <h2 className="mb-2 text-2xl text-primary">Vamos conversar?</h2>
              <p className="mb-4 text-sm text-foreground/70">
                Você não precisa chegar com a história organizada. O primeiro contato serve para entender o que você procura.
              </p>
              <p className="mb-5 text-sm">Sessão individual de 50 minutos: <strong>R$ 130</strong></p>
              <button type="button" onClick={() => setLocation("/obrigado")} className="w-full rounded-md bg-primary px-5 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground hover:bg-accent hover:text-primary">
                Agendar sessão online
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background py-8 pb-24 md:pb-8">
        <div className="container flex flex-col items-center justify-between gap-4 text-xs md:flex-row">
          <p className="mb-0">© {new Date().getFullYear()} Jorge Dias · Psicólogo · CRP 08/31462</p>
          <div className="flex gap-6 font-semibold uppercase tracking-wider">
            <Link href="/politica-privacidade">Privacidade</Link>
            <Link href="/termos-uso">Termos</Link>
          </div>
        </div>
      </footer>

      <button type="button" onClick={() => goTo("clinica")} aria-label="Agendar sessão online" className="fixed bottom-5 right-5 z-40 rounded-full bg-primary p-4 text-primary-foreground shadow-2xl ring-2 ring-white/40">
        <MessageCircle size={24} fill="currentColor" />
      </button>
    </div>
  );
}
