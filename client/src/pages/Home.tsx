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
    title: "Relacionamento amoroso",
    phrase: "“Eu sei que essa relação me faz mal, mas não consigo sair dela.”",
    items: ["**Dependência emocional** em relação à outra pessoa", "Relacionamentos com **controle, desrespeito ou abuso**", "Ciúmes frequentes e **medo de ser abandonado**", "Um término que **não sai dos seus pensamentos**"],
  },
  {
    title: "Relações familiares",
    phrase: "“Quando digo não à minha família, sinto que sou uma pessoa ruim.”",
    items: ["**Culpa e cobranças** que se repetem", "Controle que se apresenta como **preocupação ou cuidado**", "Conflitos frequentes com **pais e irmãos**", "Dificuldade de **tomar decisões sobre a própria vida**"],
  },
  {
    title: "Trabalho e amizades",
    phrase: "“Depois das conversas, começo a duvidar do que eu mesmo percebi.”",
    items: ["Um chefe ou um ambiente de trabalho **que desrespeita**", "Situações de **manipulação e desvalorização**", "Dificuldade de **dizer até onde o outro pode ir**", "Amizades em que você **se doa muito e recebe pouco**"],
  },
];

const testimonials = [
  ["Thamires", "Os meus atendimentos com o Jorge têm sido ótimos. Me sinto à vontade para compartilhar e sempre recebo feedbacks que realmente agregam. Super indico."],
  ["Renato", "Um profissional empático, responsável e competente. Ele transforma a sessão em um espaço seguro e acolhedor."],
  ["Alberto", "Desde que comecei a terapia, tenho experimentado um progresso significativo. Sua empatia e compreensão foram fundamentais para eu me sentir confortável."],
  ["Ronaldo", "Já faço acompanhamento há algum tempo e a evolução é realmente perceptível e gratificante."],
];

const faqs = [
  ["Preciso ter certeza de que a relação é abusiva?", "**Não.** Você pode procurar terapia mesmo com dúvidas. Vamos buscar compreender o que acontece, sem pressa de dar um nome à situação."],
  ["Você vai me dizer para terminar ou me afastar?", "**Não. Essa decisão é sua.** A terapia ajuda você a enxergar melhor as possibilidades. Quando existe risco, a sua segurança vem em primeiro lugar."],
  ["Você diz se a outra pessoa é narcisista?", "Não faço diagnóstico de quem não está em atendimento. O cuidado se volta para **o que você vive** e para como essa relação afeta você."],
  ["Qual é a abordagem?", "O atendimento tem base na **psicanálise**. Olhamos para a sua história, os seus conflitos e as situações que se repetem."],
  ["Como são as sessões?", "Duram **50 minutos** e acontecem pela internet, no Google Meet. Combinamos a frequência de acordo com a sua necessidade."],
  ["O que eu falar fica em segredo?", "**Sim.** O atendimento é protegido pelo sigilo profissional, também quando é feito pela internet."],
  ["Você atende situações urgentes?", "Atendimentos pontuais dependem de horários disponíveis. **Se houver risco imediato, procure um serviço de emergência.** Ligue 190, 180 (violência contra a mulher) ou 188 (apoio emocional, CVV)."],
];

function rich(text: string) {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i} className="font-bold text-primary">{part}</strong> : part));
}

const cta = "inline-flex items-center justify-center rounded-md bg-accent px-6 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-opacity hover:opacity-90";

function Section({ id, title, tone = "bg-white", children }: { id?: string; title: string; tone?: string; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-16 py-10 md:py-14 ${tone}`}>
      <div className="container">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-center text-[1.7rem] leading-tight text-balance md:text-4xl">{title}</h2>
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

        <Section id="vivencia" title="Quando a relação estreita o seu mundo">
          <div className="mx-auto max-w-xl space-y-4 text-left text-lg leading-relaxed text-foreground/85 md:text-xl">
            <p>{rich("Ninguém existe sozinho. É a partir da convivência com outras pessoas que **descobrimos quem somos e quem poderemos ser**.")}</p>
            <p>{rich("Por isso, quando uma relação faz mal, **o sofrimento não fica apenas nela**. Ele também muda a maneira como vivemos o restante da vida.")}</p>
            <p>{rich("Fica difícil dormir, trabalhar ou aproveitar um momento com os amigos, porque **o mesmo assunto volta à cabeça**.")}</p>
            <p>{rich("A chegada de uma mensagem pode causar tensão. Quando a resposta não vem, você começa a **procurar explicações para o silêncio**.")}</p>
            <p>{rich("Com o tempo, pode surgir a sensação de que o que você sente **só é válido quando a outra pessoa concorda**.")}</p>
            <p>{rich("E um futuro que antes tinha várias possibilidades **parece se resumir a um único caminho**.")}</p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              ["Angústia", "É uma **inquietação difícil de explicar**. Permanecer na situação machuca, mas pensar em sair também dá medo. Mesmo em dias tranquilos, parece que **algo ruim vai acontecer**."],
              ["Medo de escolher", "Você percebe que existem escolhas, mas teme perder **o afeto, a paz em casa, o emprego ou a companhia**. Por isso, acaba adiando decisões importantes."],
              ["Perda de si", "Para evitar brigas, você se adapta cada vez mais. Depois, já não sabe se está fazendo **o que deseja** ou apenas **o que esperam de você**."],
              ["Busca por sentido", "Você relembra conversas para entender o que houve. A pergunta **“por que isso aconteceu comigo?”** continua voltando."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-xl border border-border/50 border-l-4 border-l-accent bg-background px-4 py-4">
                <p className="mb-0 text-left text-base leading-relaxed text-foreground/75"><strong className="mb-1 block text-lg text-primary">{t}</strong>{rich(d)}</p>
              </div>
            ))}
          </div>
          <div className="mx-auto mt-8 max-w-xl space-y-4 text-left text-lg leading-relaxed text-foreground/85 md:text-xl">
            <p>{rich("Na terapia, começamos ouvindo **como você vive essa situação** e o que ela significa para você.")}</p>
            <p>{rich("Não é preciso dar um nome ao problema antes de começar. Também **não decido se você deve continuar ou ir embora**.")}</p>
            <p>{rich("Juntos, vamos observar o que se repete, o que você tem aceitado e **quais escolhas são possíveis para você**.")}</p>
          </div>
        </Section>

        <Section id="situacoes" title="Onde a confusão está acontecendo?" tone="bg-background">
          <div className="grid gap-5 md:grid-cols-3">
            {areas.map((a) => (
              <article key={a.title} className="rounded-2xl border border-border/50 bg-white p-5 shadow-sm">
                <h3 className="mb-3 text-xl text-primary">{a.title}</h3>
                <p className="mb-3 border-l-4 border-accent pl-3 text-base font-medium">{a.phrase}</p>
                <ul className="list-disc space-y-2 pl-5 text-base text-foreground/80">
                  {a.items.map((i) => <li key={i}>{rich(i)}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <blockquote className="mx-auto mt-8 max-w-2xl rounded-2xl bg-primary px-6 py-7 text-center text-xl italic leading-snug text-primary-foreground md:text-2xl" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
            Compreender os limites de uma relação começa em entender seus próprios limites.
          </blockquote>
        </Section>

        <Section id="como-funciona" title="Como funciona a terapia">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["1. Primeiro contato", "Você explica, em poucas palavras, o que está procurando e **vemos os horários disponíveis**. O contato não obriga você a continuar."],
              ["2. Sessões pela internet", "Os encontros são **individuais**, duram 50 minutos e acontecem pelo Google Meet, **com sigilo profissional**."],
              ["3. Acompanhamento", "Vamos compreender o que se repete, o que mantém o sofrimento e **o que pode mudar**, respeitando o seu tempo."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-xl border border-border/50 bg-secondary/15 p-5">
                <h3 className="mb-2 text-lg text-primary">{t}</h3>
                <p className="text-base leading-relaxed text-foreground/80">{rich(d)}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="profissional" title="Jorge Dias" tone="bg-background">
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

        <Section title="O que dizem as pessoas atendidas">
          <div className="grid gap-4 md:grid-cols-2">
            {testimonials.map(([name, text]) => (
              <article key={name} className="rounded-2xl border border-border/40 bg-secondary/10 p-5">
                <div className="mb-2 flex gap-0.5 text-accent">
                  {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={13} fill="currentColor" />)}
                </div>
                <p className="mb-3 text-base leading-relaxed">“{text}”</p>
                <p className="text-xs font-semibold text-primary">{name}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section title="Dúvidas antes de agendar" tone="bg-background">
          <div className="space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="rounded-xl border border-border/40 bg-white p-5">
                <summary className="cursor-pointer text-lg font-semibold text-primary">{q}</summary>
                <p className="mb-0 mt-3 text-base leading-relaxed text-foreground/80">{rich(a)}</p>
              </details>
            ))}
          </div>
        </Section>

        <section id="clinica" className="scroll-mt-16 bg-primary py-14 text-primary-foreground">
          <div className="container">
            <div className="mx-auto max-w-md rounded-2xl bg-white p-7 text-center text-foreground shadow-xl">
              <h2 className="mb-2 text-2xl text-primary">Vamos conversar?</h2>
              <p className="mb-4 text-base text-foreground/80">
                Você não precisa saber explicar tudo. No primeiro contato, vamos entender o que você procura.
              </p>
              <p className="mb-5 text-base">Sessão individual de 50 minutos: <strong>R$ 130</strong></p>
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
