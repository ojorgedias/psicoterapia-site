import { useEffect, useState, type ReactNode } from "react";
import { Link } from "wouter";
import { Menu, ShieldCheck, X } from "lucide-react";

const CHECKOUT_URL = "https://chk.eduzz.com/R9JXK52P0X";
const SITE_URL = "https://www.psicologojorgedias.online/superar-uma-relacao";
const base = (import.meta as any).env?.BASE_URL ?? "/";
const asset = (file: string) => `${base}${file}`;
const sans = { fontFamily: "Inter, system-ui, sans-serif" };
const head = { fontFamily: '"Plus Jakarta Sans", Inter, system-ui, sans-serif' };

const navLinks = [
  ["Primeira aula", "#aula"],
  ["Aulas", "#curso"],
  ["Profissional", "#profissional"],
];

const modules: [string, string[]][] = [
  ["Comece aqui", ["Como usar este curso", "Quando a reflexão deve esperar"]],
  ["Por que ainda penso nessa relação?", ["Pensar na relação não significa querer voltar", "Quando ainda existe contato", "Do que exatamente você sente falta?", "Quando uma explicação ajuda e quando limita"]],
  ["Quando o outro ocupa um lugar grande demais", ["Quando a interpretação do outro ocupa o seu lugar", "Quando a relação vira medida de valor", "O que você esperava que a relação resolvesse?", "Recuperar uma referência própria"]],
  ["Quando a relação é difícil de compreender", ["Quando a proximidade dá lugar à distância", "Quando o alívio parece amor", "Discordar não é o mesmo que invalidar", "Limites, sacrifícios e autonomia", "Um mapa para observar sem diagnosticar"]],
  ["Compreender sem justificar", ["Reconhecer o dano sem exigir perfeição", "Lembranças boas e responsabilidades diferentes", "Rótulos, comportamentos e limites do diagnóstico", "Segurança, reflexão e próximos passos"]],
  ["O que ainda falta entrar nessa história?", ["Compreender sem justificar", "O que você esperava encontrar nessa relação?", "Observar os próprios comportamentos", "O que está sob sua responsabilidade hoje?"]],
  ["Encerrar sem esperar desculpas", ["O fim da relação não depende de uma confissão", "Elaborar é diferente de ruminar", "Recuperar a própria referência", "Segurança, próximos passos e o que começa agora"]],
];


const faqs = [
  ["O curso é em vídeo ou em texto?", "100% em texto, para ler no celular ou no computador, com exercícios práticos."],
  ["Quanto tempo leva?", "A leitura leva cerca de 40 minutos. Os exercícios você faz no seu ritmo."],
  ["É terapia?", "Não. É psicoeducação. Não substitui psicoterapia nem atendimento em situações de risco."],
  ["Serve se eu ainda estou na relação?", "Sim, desde que não exista ameaça, violência, perseguição ou medo de retaliação."],
  ["É um teste para saber se meu ex é narcisista?", "Não. O curso não dá diagnóstico. Ele ajuda você a observar atitudes e padrões sem depender de rótulo."],
  ["Como recebo o acesso?", "Pix ou cartão liberam na hora pela Eduzz (Nutror). Boleto leva de 1 a 3 dias úteis."],
  ["E se eu não gostar?", "Você tem 7 dias para pedir reembolso pela Eduzz."],
];

const exercise: [string, string[]][] = [
  ["O gatilho foi…", ["Uma música ou lugar", "Uma foto ou rede social", "Uma mensagem", "O silêncio da noite"]],
  ["A primeira coisa que senti foi…", ["Saudade", "Raiva", "Culpa", "Ansiedade"]],
  ["Eu queria encontrar…", ["Uma explicação", "Um pedido de desculpas", "O carinho do começo", "A certeza de que fiz o certo"]],
  ["Se pudesse pedir uma coisa ao passado…", ["Sinceridade", "Respeito", "Mais um dia bom", "Ter percebido antes"]],
  ["Talvez eu não queira voltar. Talvez eu esteja tentando…", ["entender o que aconteceu", "ser reconhecido", "me perdoar", "me despedir do que imaginei"]],
];

function Tag({ children }: { children: ReactNode }) {
  return <span className="inline-block rounded-full bg-primary px-3 py-1 text-sm font-bold text-primary-foreground mb-3">{children}</span>;
}

function Mark({ children }: { children: ReactNode }) {
  return <mark className="rounded bg-amber-200 px-1 font-bold text-[#162627]">{children}</mark>;
}

function track(event: string, params: Record<string, unknown> = {}) {
  const w = window as any;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}

// Leva gclid e UTMs do anúncio até o checkout
function checkoutHref() {
  const url = new URL(CHECKOUT_URL);
  new URLSearchParams(window.location.search).forEach((v, k) => url.searchParams.set(k, v));
  return url.toString();
}

function meta(key: string, content: string, attr = "name") {
  let node = document.querySelector(`meta[${attr}="${key}"]`);
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute(attr, key);
    document.head.appendChild(node);
  }
  node.setAttribute("content", content);
}

function usePageSetup() {
  useEffect(() => {
    const title = "O ex foi embora. E da sua cabeça? | Jorge Dias";
    const description = "Curso em texto, com exercícios, para entender por que uma relação que acabou ainda volta ao pensamento.";
    document.documentElement.lang = "pt-BR";
    document.title = title;
    meta("description", description);
    meta("robots", "index, follow");
    meta("og:title", title, "property");
    meta("og:description", description, "property");
    meta("og:type", "website", "property");
    meta("og:url", SITE_URL, "property");
    meta("og:image", new URL(asset("jorge-banner-frontal.webp"), window.location.origin).href, "property");
    meta("twitter:card", "summary_large_image");

    const add = (tag: string, id: string, props: Record<string, string>) => {
      if (document.getElementById(id)) return;
      document.head.appendChild(Object.assign(document.createElement(tag), { id, ...props }));
    };
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", SITE_URL);
    else add("link", "sales-canonical", { rel: "canonical", href: SITE_URL });
    add("link", "sales-fonts", {
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap",
    });
    add("script", "sales-course-schema", {
      type: "application/ld+json",
      textContent: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Course",
        name: "Afinal, o que significa superar uma relação?",
        description,
        inLanguage: "pt-BR",
        url: SITE_URL,
        provider: { "@type": "Person", name: "Jorge Dias" },
        offers: { "@type": "Offer", price: "47", priceCurrency: "BRL" },
      }),
    });
    track("view_landing_page");
  }, []);
}

const button = "flex w-full items-center justify-center rounded-lg bg-primary px-5 py-4 text-base font-semibold text-primary-foreground transition-colors hover:bg-accent hover:text-primary";

const buyButton = "flex w-full items-center justify-center rounded-lg bg-amber-400 px-5 py-4 text-lg font-extrabold text-[#162627] shadow-md transition-colors hover:bg-amber-300";

function Buy({ where, label = "Quero acessar o curso", className = buyButton }: { where: string; label?: string; className?: string }) {
  return (
    <div className="text-center">
    <a
      href={checkoutHref()}
      className={className}
      onClick={() => {
        track("cta_click", { where, value: 47, currency: "BRL" });
        track("begin_checkout", { placement: where, value: 47, currency: "BRL" });
      }}
    >
      {label}
    </a>
      <p className="mt-2 mb-0 text-sm font-medium text-foreground/70">R$ 47, pagamento único · 7 dias de garantia</p>
    </div>
  );
}

function Section({ id, title, tone = "bg-white", children }: { id?: string; title: string; tone?: string; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-14 py-12 sm:py-16 ${tone}`}>
      <div className="container">
        <div className="max-w-3xl mx-auto">
          <h2 style={head} className="text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight text-primary text-balance mb-6">
            {title}
          </h2>
          {children}
        </div>
      </div>
    </section>
  );
}

export default function SalesLetter() {
  usePageSetup();
  const [menu, setMenu] = useState(false);
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const quiz = document.getElementById("quiz")?.closest("section")?.getBoundingClientRect();
      const offer = document.getElementById("oferta")?.getBoundingClientRect();
      const offerVisible = !!offer && offer.top < window.innerHeight && offer.bottom > 0;
      setShowBar(!!quiz && quiz.bottom < 0 && !offerVisible);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const [picked, setPicked] = useState<Record<number, string>>({});
  const step = Object.keys(picked).length;

  return (
    <div style={sans} className="bg-background text-foreground pb-24 md:pb-0">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/30 bg-background/95 backdrop-blur-md">
        <nav className="container flex h-14 items-center justify-between">
          <Link href="/" style={head} className="text-base font-bold text-primary">
            Jorge Dias <span className="font-normal opacity-75">· Psicólogo</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(([name, href]) => (
              <a key={href} href={href} className="nav-link">{name}</a>
            ))}
          </div>
          <button type="button" className="md:hidden text-primary" onClick={() => setMenu(!menu)} aria-label={menu ? "Fechar menu" : "Abrir menu"} aria-expanded={menu}>
            {menu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
        {menu && (
          <div className="md:hidden container flex flex-col pb-4">
            {navLinks.map(([name, href]) => (
              <a key={href} href={href} onClick={() => setMenu(false)} className="py-3 text-lg font-semibold text-primary">{name}</a>
            ))}
          </div>
        )}
      </header>

      <main>
        <section className="bg-[#162627] text-white pt-20 pb-10 lg:pt-32 lg:pb-20">
          <div className="container grid gap-7 justify-items-center">
            <h1 style={head} className="text-[2.125rem] sm:text-5xl font-extrabold leading-[1.1] tracking-tight text-white text-center text-balance mb-0">
              E se existisse um botão pra apagar da mente?
            </h1>
            <figure className="m-0 w-full max-w-sm mx-auto rounded-2xl bg-white p-4 text-[#162627] shadow-xl">
              <p className="mb-3 text-center font-mono font-bold">SCANNER DE RELAÇÕES</p>
              <div className="rounded-lg border-2 border-dashed border-[#162627]/40 p-3 mb-2">
                <p className="text-xs font-semibold mb-1">Diagnóstico da história</p>
                <p className="inline-block -rotate-2 rounded border-4 border-amber-500 px-3 text-xl font-black uppercase text-amber-700 mb-0">Complicada</p>
              </div>
              <p className="text-xs font-semibold mb-1">Divisão da culpa</p>
              <div className="grid grid-cols-[minmax(4rem,20fr)_80fr] gap-1 mb-2 text-center text-white">
                <p className="rounded-l-lg bg-green-700 py-2 mb-0"><strong className="block text-2xl">20%</strong><span className="text-xs">sua</span></p>
                <p className="rounded-r-lg bg-red-700 py-2 mb-0"><strong className="block text-2xl">80%</strong><span className="text-xs">do ex</span></p>
              </div>
              <div className="rounded-lg bg-[#162627] p-3 text-white">
                <p className="text-xs font-semibold mb-1">Recomendação</p>
                <p className="font-black uppercase mb-0">Apagar da memória</p>
              </div>
              <figcaption className="mt-3 rounded-lg bg-amber-200 p-3 text-center">
                <span className="block text-sm">Infelizmente, esse botão não existe.</span>
                <strong className="block text-3xl font-black">Mas existe um jeito.</strong>
              </figcaption>
            </figure>
          </div>
        </section>

        <article id="aula" className="scroll-mt-14 bg-white py-12 sm:py-16">
          <div className="container">
            <div className="max-w-[38rem] mx-auto text-lg leading-[1.7] space-y-12">
              <header>
                <Tag>Abri a primeira aula pra você · Módulo 1, aula 1</Tag>
                <h2 style={head} className="text-3xl sm:text-4xl font-extrabold leading-tight text-primary text-balance mb-4">Pensar na relação <Mark>não significa querer voltar</Mark></h2>
                <p className="mb-0">Se você sabe que uma relação <strong>fazia mal</strong>, pode parecer contraditório continuar pensando nela.</p>
              </header>

              <section>
                <p className="text-2xl sm:text-3xl font-extrabold leading-snug text-primary">O cérebro gosta de conclusões rápidas:</p>
                <ol className="list-none pl-0 space-y-2 font-bold">
                  {["💭 Se penso, sinto falta", "💔 Se sinto falta, ainda amo", "↩️ Se ainda amo, talvez devesse voltar"].map((step, i) => (
                    <li key={step} style={{ marginLeft: `${i * 1.25}rem` }} className="rounded-lg border border-red-300 bg-red-50 px-4 py-2 text-red-900">{step}</li>
                  ))}
                </ol>
                <p className="mt-5 rounded-xl bg-[#162627] p-5 text-center text-2xl font-extrabold leading-snug text-white">Por trás da lembrança, tem outras coisas escondidas.</p>
              </section>

              <section>
                <Tag>O que está escondido</Tag>
                <p>Você pode pensar em alguém porque sente:</p>
                <div className="flex flex-wrap gap-2 mb-4 font-semibold">
                  {["raiva", "frustração", "culpa", "indignação", "dúvida"].map((e) => (
                    <span key={e} className="rounded-full border-2 border-primary/20 px-4 py-1">{e}</span>
                  ))}
                </div>
                <p>Ou porque ainda tenta entender como uma pessoa carinhosa <Mark>se tornou distante</Mark>.</p>
                <p className="mt-10 mb-0 text-center text-2xl sm:text-3xl font-extrabold leading-snug text-primary">A mente não revisita apenas o que deseja. Também revisita o que <Mark>não conseguiu organizar</Mark>.</p>
              </section>

              <section className="rounded-2xl bg-[#162627] p-6 text-white">
                <p><strong>Primeira cena:</strong> um personagem gentil e apaixonado.</p>
                <p><strong>De repente:</strong> começa a mentir, desaparecer e tratar suas inseguranças como exagero.</p>
                <p><strong>Última cena:</strong> ninguém explica a mudança. O filme acaba.</p>
                <p className="text-2xl font-extrabold leading-snug text-amber-200 mb-0">Sua mente começa a reprisar o filme sem parar.</p>
              </section>

              <section>
                <p>Ana abre uma conversa antiga (mensagens ilustrativas):</p>
                <p className="w-4/5 rounded-2xl rounded-bl-none bg-gray-100 p-4 mb-0">Chegou bem? Como foi seu dia? ❤️</p>
                <p className="my-5 flex items-center gap-3 text-sm font-bold text-foreground/60 before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">alguns meses depois</p>
                <p className="w-4/5 ml-auto rounded-2xl rounded-br-none bg-green-100 text-green-900 p-4 mb-2"><small className="block font-bold">Ana</small>Precisamos conversar, você tá diferente.</p>
                <p className="w-4/5 rounded-2xl rounded-bl-none bg-gray-100 p-4">Você está exagerando.</p>
                <p className="mb-0">Ana não quer necessariamente voltar. Ela tenta entender <Mark>como as duas versões cabem na mesma história</Mark>.</p>
                <div className="mt-6"><Buy where="lesson_middle" label="Quero sair dessa conversa" /></div>
              </section>

              <section>
                <Tag>As duas coisas são verdade</Tag>
                <div className="grid sm:grid-cols-2 gap-3 mb-4">
                  <p className="rounded-xl border-t-4 border-green-600 bg-green-50 p-4 mb-0">Momentos bons <strong>podem ter sido reais</strong>. O sofrimento posterior não transforma tudo em mentira.</p>
                  <p className="rounded-xl border-t-4 border-red-600 bg-red-50 p-4 mb-0">A relação <strong>pode ter se tornado ruim</strong> para você. O carinho anterior não apaga o dano.</p>
                </div>
                <p className="font-bold text-primary mb-2">Quando essa pessoa aparecer na sua cabeça, pergunte o que apareceu agora:</p>
                <ul className="list-disc pl-6 space-y-1 mb-5">
                  <li>a pessoa?</li>
                  <li>a falta?</li>
                  <li>a ferida?</li>
                  <li>a dúvida?</li>
                  <li>ou a história que você queria ter vivido?</li>
                </ul>
                <p className="border-l-4 border-primary pl-4 font-semibold mb-0"><strong>Pensar não é voltar.</strong> Você pode procurar respostas sobre o que aconteceu sem procurar quem fez acontecer.</p>
              </section>

              <section className="rounded-2xl bg-[#F4F3EF] p-5 sm:p-7">
                <span id="quiz" />
                <Tag>Sua vez · {Math.min(step + 1, exercise.length)} de {exercise.length}</Tag>
                <h3 style={head} className="text-2xl font-extrabold text-primary mb-1">Por que essa lembrança voltou?</h3>
                <p className="text-base">Pense na última vez que essa pessoa apareceu na sua cabeça e responda cinco perguntas. Suas escolhas não são salvas nem enviadas.</p>
                <div className="h-2 rounded-full bg-white mb-5">
                  <div className="h-2 rounded-full bg-primary transition-all" style={{ width: `${(step / exercise.length) * 100}%` }} />
                </div>
                <div aria-live="polite">
                  {step < exercise.length ? (
                    <fieldset key={step}>
                      <legend className="font-bold text-primary mb-3">{exercise[step][0]}</legend>
                      <div className="grid gap-2">
                        {[...exercise[step][1], "Outra coisa"].map((o) => (
                          <button key={o} type="button" className="rounded-lg border-2 border-primary/20 bg-white px-4 py-2 text-left text-base hover:border-primary"
                            onClick={() => {
                              // registra só a conclusão, nunca as respostas
                              if (step === exercise.length - 1) track("lesson_exercise_complete");
                              setPicked({ ...picked, [step]: o });
                            }}>
                            {o}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  ) : (
                    <>
                      <p className="rounded-xl border-2 border-accent bg-white p-5 text-xl font-bold text-primary mb-5">
                        {picked[4] === "Outra coisa" ? "Talvez você esteja tentando algo que ainda não tem nome. Tudo bem não saber." : `Talvez você não queira voltar. Talvez esteja tentando ${picked[4]}.`}
                      </p>
                      <p className="text-center font-bold text-primary mb-3">O curso continua daqui.</p>
                      <Buy where="lesson_quiz" label="Entender por que isso volta" />
                    </>
                  )}
                </div>
                {step > 0 && (
                  <button type="button" className="mt-4 text-sm font-semibold text-primary underline" onClick={() => setPicked(Object.fromEntries(Object.entries(picked).slice(0, -1)))}>
                    Voltar uma pergunta
                  </button>
                )}
              </section>
            </div>
          </div>
        </article>

        <Section title="Sentir saudade ou estar preso?">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border-t-4 border-primary bg-[#F4F3EF] p-5">
              <h3 style={head} className="text-xl font-extrabold text-primary mb-3">Saudade</h3>
              <ul className="list-disc pl-5 space-y-2 mb-0">
                <li>A lembrança vem, aperta e você volta para o seu dia.</li>
                <li>Você sente falta sem precisar obedecer a essa falta.</li>
                <li>Dá para lembrar do bom sem apagar o ruim.</li>
              </ul>
            </div>
            <div className="rounded-2xl border-t-4 border-accent bg-[#F4F3EF] p-5">
              <h3 style={head} className="text-xl font-extrabold text-primary mb-3">Estar preso</h3>
              <ul className="list-disc pl-5 space-y-2 mb-0">
                <li>A mesma pergunta volta e nada novo aparece.</li>
                <li>Você passa horas interpretando uma mensagem.</li>
                <li>Parece que só o outro pode encerrar a história.</li>
              </ul>
            </div>
          </div>
          <p className="mt-4 mb-0 text-sm text-foreground/70">Não é um teste nem um diagnóstico. As duas coisas podem se misturar.</p>
        </Section>

        <Section id="caminho" title="O jeito não é apagar. É organizar." tone="bg-[#162627] [&_h2]:!text-white text-white">
          <ol className="list-none pl-0 ml-4 border-l-2 border-white/30 space-y-6 mb-0">
            {[
              ["1", "Entender", "O que a sua cabeça está tentando resolver quando aperta o replay."],
              ["2", "Separar", "O que é saudade, o que é culpa, o que é alívio e o que é controle com roupa de cuidado."],
              ["3", "Retomar", "O que depende de você hoje, mesmo que o pedido de desculpas nunca chegue."],
            ].map(([n, title, text]) => (
              <li key={n} className="relative pl-8">
                <span style={head} className="absolute -left-[1.05rem] flex h-8 w-8 items-center justify-center rounded-full bg-white font-extrabold text-primary">{n}</span>
                <p className="mb-0"><strong className="block text-xl text-white">{title}</strong>{text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="curso" title="Os próximos capítulos">
          <p className="text-xl font-bold text-primary mb-3">O que você leu até agora é o que você encontrará na primeira aula do módulo 1.</p>
          <p className="text-foreground/80 mb-5">Uma aula você já fez. No total são 27 aulas em texto, com 25 exercícios. Toque em um módulo para espiar.</p>
          <div className="space-y-3">
            {modules.map(([title, lessons], i) => (
              <details key={title} open={i === 1} className="rounded-xl border border-border/60 p-4">
                <summary className="cursor-pointer font-bold text-primary">
                  Módulo {i}: {title}
                </summary>
                <ol className="mt-3 pl-5 list-decimal space-y-1.5">
                  {lessons.map((lesson) => (
                    <li key={lesson}>
                      {i === 1 && lesson === lessons[0] ? <><mark className="rounded bg-amber-200 px-1 font-bold">{lesson}</mark> ✅</> : lesson}
                    </li>
                  ))}
                </ol>
              </details>
            ))}
          </div>
          <div className="mt-7"><Buy where="modules" label="Ver os próximos capítulos" /></div>
        </Section>

        <Section id="profissional" title="Quem está por trás do roteiro" tone="bg-[#F4F3EF]">
          <div className="grid gap-6 md:grid-cols-2 md:items-center">
            <img src={asset("jorge-hero-clinic.webp")} alt="Jorge Dias no consultório" loading="lazy" className="w-full aspect-[4/3] rounded-xl object-cover object-[50%_18%]" />
            <div>
              <h3 style={head} className="text-xl font-extrabold text-primary mb-1">Jorge Dias</h3>
              <p className="text-sm text-foreground/70 mb-3">Psicólogo</p>
              <p className="mb-3">
                No consultório, essa reprise costuma começar assim: <strong>“eu sei que me fez mal, mas não consigo parar de pensar nisso”</strong>. Reuni neste curso o que mais ajuda nessa hora.
              </p>
              <p className="rounded-xl border-l-4 border-accent bg-white p-4 text-lg font-bold text-primary mb-0">Pós-graduação em Personalidade, Neuropsicologia e Existencialismo</p>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-2 text-center">
            {[["+3.000", "horas de atendimento clínico"], ["UEL", "formação em Psicologia"], ["CRP", "08/31462"]].map(([big, small]) => (
              <p key={big} className="rounded-xl bg-white p-2 mb-0"><strong style={head} className="block text-xl sm:text-3xl font-extrabold text-primary">{big}</strong><span className="text-xs sm:text-sm">{small}</span></p>
            ))}
          </div>
        </Section>

        <Section id="oferta" title="Que tal trocar a reprise por uma leitura?" tone="bg-white">
          <div className="rounded-2xl border-2 border-primary p-6 sm:p-8 shadow-xl">
            <p style={head} className="-mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 rounded-t-xl bg-primary p-5 text-center text-xl font-extrabold text-primary-foreground">Afinal, o que significa superar uma relação?</p>
            <ul className="list-disc pl-5 space-y-1 mb-5">
              <li>27 aulas em texto e 25 exercícios</li>
              <li>Leitura no celular ou no computador</li>
              <li>Pix e cartão liberam na hora</li>
              <li>7 dias de garantia pela Eduzz</li>
            </ul>
            <p style={head} className="text-5xl sm:text-6xl font-extrabold text-primary mb-1">R$ 47</p>
            <p className="text-lg text-foreground/70 mb-5">pagamento único</p>
            <Buy where="offer" label="Começar a ler hoje" />
          </div>
        </Section>

        <Section title="Antes do próximo capítulo">
          <div className="space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="rounded-xl border border-border/60 p-4">
                <summary className="cursor-pointer font-bold text-primary">{q}</summary>
                <p className="mt-3 mb-0 text-sm leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
          <div className="mt-8"><Buy where="final" label="Começar a ler hoje" /></div>
        </Section>

        <Section title="Prefere conversar sobre a sua história?" tone="bg-[#F4F3EF]">
          <p className="text-lg leading-relaxed mb-5">O curso ajuda a entender. Na terapia individual, a gente olha para o que acontece especificamente com você.</p>
          <a href="/#clinica" className="flex justify-center rounded-lg border-2 border-primary px-5 py-4 font-semibold text-primary" onClick={() => track("therapy_click")}>Agendar sessão online</a>
        </Section>

        <section className="bg-secondary/20 border-t border-border/30 py-6">
          <div className="container">
            <div className="max-w-3xl mx-auto flex gap-3 text-sm leading-relaxed">
              <ShieldCheck className="shrink-0 text-primary" size={20} />
              <p className="mb-0">
                <strong className="text-primary">Se existe risco, a sua segurança vem primeiro.</strong> Se há ameaça, perseguição, violência, controle financeiro, isolamento, monitoramento ou medo de retaliação, procure ajuda. Não use este curso para confrontar alguém que ameaça você. Ligue 180 · 190 em emergências · CVV 188.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="mb-0">© {new Date().getFullYear()} Jorge Dias · Psicólogo · CRP 08/31462</p>
          <div className="flex gap-6 font-semibold">
            <Link href="/politica-privacidade">Privacidade</Link>
            <Link href="/termos-uso">Termos</Link>
          </div>
        </div>
      </footer>

      {showBar && (
        <div className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
          <a href={checkoutHref()} className={buyButton} onClick={() => track("begin_checkout", { placement: "sticky_bar", value: 47, currency: "BRL" })}>
            Começar a ler · R$ 47
          </a>
        </div>
      )}
    </div>
  );
}
