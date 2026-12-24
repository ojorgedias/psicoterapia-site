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
  ["Por que ainda penso", "#porque"],
  ["Caminho", "#caminho"],
  ["Aulas", "#curso"],
  ["Profissional", "#profissional"],
];

const traps = [
  ["Assuntos sem resposta", "Sua cabeça vira uma sala de roteiristas de madrugada, tentando explicar como alguém tão carinhoso virou um estranho sem aviso."],
  ["Confundir alívio com amor", "Depois de dias de frieza ou briga, um gesto de carinho faz você relaxar. E o fim do sufoco ganha o nome de amor."],
  ["Deixar o outro definir o que você sente", "A pessoa insiste que você está exagerando. Aos poucos, você para de confiar na própria cabeça."],
  ["A gangorra do quente e frio", "Num dia é carinho, no outro é distância. Você continua tentando acertar a fórmula para trazer de volta quem a pessoa era no começo."],
  ["Culpa de ir embora", "Quando a pessoa se faz de vítima, quem gosta de ajudar fica preso. Seguir a vida parece abandono."],
  ["Esperar a confissão", "A ideia de que essa porta só fecha no dia em que o outro pedir desculpas e admitir tudo o que fez."],
];

const modules: [string, string[]][] = [
  ["Comece aqui", ["Como usar este curso", "Quando a reflexão deve esperar"]],
  ["Por que ainda penso nessa relação?", ["Pensar na relação não significa querer voltar", "Quando não dá para bloquear", "Saudade de quem, exatamente?", "Quando uma explicação ajuda e quando limita"]],
  ["Quando o outro ocupa um lugar grande demais", ["Quando a interpretação do outro ocupa o seu lugar", "Quando a relação vira medida de valor", "O que você esperava que a relação resolvesse?", "Recuperar uma referência própria"]],
  ["Quando a relação é difícil de compreender", ["Quando a proximidade dá lugar à distância", "Era amor ou só alívio?", "Discordar não é o mesmo que invalidar", "Limites, sacrifícios e autonomia", "Um mapa para observar sem diagnosticar"]],
  ["Compreender sem justificar", ["Reconhecer o dano sem exigir perfeição", "Lembranças boas e responsabilidades diferentes", "Rótulos, comportamentos e limites do diagnóstico", "Segurança, reflexão e próximos passos"]],
  ["O que ainda falta entrar nessa história?", ["Compreender sem justificar", "O que você esperava encontrar nessa relação?", "Observar os próprios comportamentos", "O que está sob sua responsabilidade hoje?"]],
  ["Encerrar sem esperar confissão", ["E se o pedido de desculpas nunca vier?", "Pensando ou só dando voltas?", "Recuperar a própria referência", "Segurança, próximos passos e o que começa agora"]],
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

const returns = [
  ["A pessoa", "Pode ser saudade mesmo. Sentir isso não obriga você a voltar: a saudade pode ser sentida sem ser obedecida."],
  ["A falta", "Talvez seja falta da rotina, da companhia ou de ter alguém para dividir o domingo. O silêncio coloca um rosto em todos os cômodos."],
  ["Uma ferida", "Algo que machucou continua pedindo reconhecimento. Voltar a isso não quer dizer que você queira a relação de novo."],
  ["Uma dúvida", "Como alguém tão carinhoso ficou distante? A mente também revisita aquilo que não conseguiu organizar."],
  ["A história que eu queria ter vivido", "Um término pode encerrar um futuro que só existia na imaginação. Essa perda também pesa."],
];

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
    if (!document.querySelector('link[rel="canonical"]'))
      add("link", "sales-canonical", { rel: "canonical", href: SITE_URL });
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
        offers: { "@type": "Offer", price: "130", priceCurrency: "BRL" },
      }),
    });
    track("view_landing_page");
  }, []);
}

const button = "flex w-full items-center justify-center rounded-lg bg-primary px-5 py-4 text-base font-semibold text-primary-foreground transition-colors hover:bg-accent hover:text-primary";

function Buy({ where, label = "Quero acessar o curso" }: { where: string; label?: string }) {
  return (
    <a
      href={checkoutHref()}
      className={button}
      onClick={() => {
        track("cta_click", { where, value: 130, currency: "BRL" });
        track("begin_checkout", { placement: where, value: 130, currency: "BRL" });
      }}
    >
      {label}
    </a>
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
  const [came, setCame] = useState<number | null>(null);

  return (
    <div style={sans} className="bg-background text-foreground">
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
        <section className="bg-[#F4F3EF] pt-24 pb-10 lg:pt-32 lg:pb-20">
          <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="max-w-xl">
              <h1 style={head} className="text-[2rem] sm:text-4xl lg:text-5xl font-extrabold leading-[1.12] tracking-tight text-primary text-balance mb-4">
                O ex foi embora. O triplex na sua cabeça continua ocupado?
              </h1>
              <p className="text-lg leading-relaxed text-foreground/85 mb-6">
                Você sabe que acabou, talvez saiba até que fazia mal, e mesmo assim a história volta. Isso não significa que você queira voltar. O caminho começa por entender <strong>o que a sua cabeça ainda está tentando resolver</strong>.
              </p>
              <a href="#porque" className={button}>Entender por que ainda penso</a>
              <p className="mt-3 text-center text-sm text-foreground/70 mb-0">Jorge Dias, psicólogo, CRP 08/31462</p>
            </div>
            <img src={asset("jorge-banner-frontal.webp")} alt="Psicólogo Jorge Dias" loading="lazy" className="hidden lg:block ml-auto w-full max-w-md aspect-[4/4.6] rounded-2xl object-cover object-[50%_15%]" />
          </div>
        </section>

        <Section id="porque" title="Por que você não consegue esquecer?">
          <p className="text-lg leading-relaxed mb-4">
            Pensamentos não são detectores de desejo. Você pode pensar em alguém por saudade, raiva, curiosidade, culpa ou porque ainda tenta entender o que aconteceu.
          </p>
          <p className="leading-relaxed mb-6">
            É como uma série em que o personagem gentil começa a mentir e sumir, e os créditos sobem sem explicação. A cabeça vira uma sala de roteiristas trabalhando sem autorização.
          </p>
          <div className="rounded-2xl bg-[#F4F3EF] p-5 sm:p-6">
            <p style={head} className="text-lg font-bold text-primary mb-4">Teste agora: da última vez que essa pessoa apareceu na sua cabeça, o que veio?</p>
            <div className="flex flex-wrap gap-2">
              {returns.map(([label], i) => (
                <button key={label} type="button" aria-pressed={came === i} onClick={() => setCame(i)} className={`rounded-lg border border-primary/30 px-4 py-2 text-sm font-semibold ${came === i ? "bg-primary text-primary-foreground" : "bg-white text-primary"}`}>
                  {label}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              {came !== null && (
                <div className="mt-4 rounded-xl bg-white p-4 leading-relaxed">
                  <p className="mb-3">{returns[came][1]}</p>
                  <p className="mb-0 font-semibold text-primary">Agora complete: “Talvez eu não esteja querendo voltar. Talvez eu esteja tentando ______”.</p>
                </div>
              )}
            </div>
          </div>
        </Section>

        <Section id="o-que-prende" title="O que costuma manter a história aberta" tone="bg-[#F4F3EF]">
          <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
            {traps.map(([title, text]) => (
              <div key={title} className="border-l-4 border-accent pl-4">
                <h3 style={head} className="text-lg font-bold leading-snug text-primary mb-1">{title}</h3>
                <p className="leading-relaxed mb-0">{text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="caminho" title="O caminho não é esquecer à força">
          <p className="text-lg leading-relaxed mb-5">Repetir a mesma dúvida cansa, mas não fecha a história. O trabalho tem três movimentos:</p>
          <ol className="list-decimal pl-5 space-y-3 mb-0">
            <li><strong className="text-primary">Entender</strong> por que uma relação difícil ainda aparece na sua cabeça.</li>
            <li><strong className="text-primary">Separar</strong> saudade, culpa, alívio e controle disfarçado de cuidado.</li>
            <li><strong className="text-primary">Cuidar</strong> do que depende de você hoje, sem esperar uma confissão.</li>
          </ol>
        </Section>

        <Section id="amostra" title="Veja esse caminho na prática" tone="bg-[#ECEEEF]">
          <div className="rounded-2xl bg-white p-5 sm:p-8 space-y-6 leading-relaxed">
            <div>
              <p className="text-sm font-semibold text-primary/70 mb-2">Módulo 0, aula 1</p>
              <p className="mb-0">
                “Seria confortável se existisse um botão capaz de escanear uma relação e imprimir um resultado: diagnóstico da história, complicada; culpa, 43% sua e 57% da outra pessoa; recomendação, bloquear às 14h37.”
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-primary/70 mb-2">Módulo 1, aula 2: sobre uma conversa que era só para combinar a rotina da filha</p>
              <blockquote className="border-l-4 border-accent pl-4 text-lg font-medium text-primary">
                “É como ir ao mercado comprar leite e voltar com uma discussão sobre a infância do caixa, três quilos de culpa e nenhum leite.”
              </blockquote>
            </div>
            <div>
              <p className="text-sm font-semibold text-primary/70 mb-2">Exercício do módulo 1, aula 3: a autópsia da saudade</p>
              <ul className="list-none pl-0 space-y-2 mb-0">
                {["Naquele momento eu estava…", "O que eu queria receber era…", "A parte da relação que apareceu na memória foi…", "O que ficou fora dessa memória foi…", "Se essa necessidade não dependesse daquela pessoa, eu poderia buscá-la em…"].map((item) => (
                  <li key={item} className="rounded-lg bg-[#F4F3EF] px-4 py-2">{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="curso" title="O curso que organiza esse caminho">
          <p className="text-foreground/80 mb-5">Com bom humor e sem diagnosticar ninguém: 27 aulas curtas em texto e 25 exercícios. Toque em um módulo para ver as aulas.</p>
          <div className="space-y-3">
            {modules.map(([title, lessons], i) => (
              <details key={title} open={i === 1} className="rounded-xl border border-border/60 p-4">
                <summary className="cursor-pointer font-bold text-primary">
                  Módulo {i}: {title}
                </summary>
                <ol className="mt-3 pl-5 list-decimal space-y-1.5">
                  {lessons.map((lesson) => <li key={lesson}>{lesson}</li>)}
                </ol>
              </details>
            ))}
          </div>
        </Section>

        <Section id="profissional" title="Quem escreveu" tone="bg-[#F4F3EF]">
          <div className="grid gap-6 md:grid-cols-2 md:items-center">
            <img src={asset("jorge-hero-clinic.webp")} alt="Jorge Dias no consultório" loading="lazy" className="w-full aspect-[4/3] rounded-xl object-cover object-[50%_18%]" />
            <div>
              <h3 style={head} className="text-xl font-extrabold text-primary mb-1">Jorge Dias</h3>
              <p className="text-sm text-foreground/70 mb-3">Psicólogo, CRP 08/31462</p>
              <p className="mb-3">
                Reuni aqui o que mais ajuda no consultório quando alguém diz: <strong>“eu sei que me fez mal, mas não consigo parar de pensar nisso”</strong>.
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm mb-0">
                <li>Formado em Psicologia pela UEL</li>
                <li>Estudos em Personalidade, Neuropsicologia e Existencialismo</li>
                <li>Mais de 3.000 horas de atendimento clínico</li>
              </ul>
            </div>
          </div>
        </Section>

        <Section id="oferta" title="Comece a organizar essa história" tone="bg-white">
          <div className="rounded-2xl border-2 border-primary/20 p-6 sm:p-8">
            <ul className="list-disc pl-5 space-y-1 mb-5">
              <li>27 aulas em texto e 25 exercícios</li>
              <li>Leitura no celular ou no computador</li>
              <li>Pix e cartão liberam na hora</li>
              <li>7 dias de garantia pela Eduzz</li>
            </ul>
            <p style={head} className="text-4xl font-extrabold text-primary mb-1">R$ 130</p>
            <p className="text-sm text-foreground/70 mb-5">Opções de parcelamento no checkout.</p>
            <Buy where="offer" />
          </div>
        </Section>

        <Section title="E quando o que prende é a culpa?" tone="bg-[#ECEEEF]">
          <p className="text-lg leading-relaxed mb-4">“Depois de tudo que fiz por você.” Uma frase assim transforma a sua escolha numa ofensa, e ir embora passa a parecer ingratidão.</p>
          <p className="leading-relaxed mb-4">Cuidado considera a sua vontade. Controle transforma ajuda em dívida. Gratidão não é um contrato de obediência.</p>
          <div className="rounded-2xl bg-white p-5 mb-6">
            <p className="font-bold text-primary mb-2">Pergunte a si mesmo</p>
            <p className="mb-0">Quando você disse “obrigado, mas prefiro fazer de outro jeito”, a pessoa respeitou, ou cobrou e ameaçou?</p>
          </div>
          <p className="mb-5">O curso trabalha essa situação no módulo 3, e também a dúvida sobre a própria percepção e o contato que não dá para cortar.</p>
          <Buy where="second_pain" />
        </Section>

        <Section title="Perguntas frequentes">
          <div className="space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="rounded-xl border border-border/60 p-4">
                <summary className="cursor-pointer font-bold text-primary">{q}</summary>
                <p className="mt-3 mb-0 text-sm leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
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

    </div>
  );
}
