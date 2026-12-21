import { useEffect, useState, type ReactNode } from "react";
import { Link } from "wouter";

/* ------------------------------------------------------------------ */
/* CONFIGURAÇÃO — preencha quando tiver os dados                       */
/* ------------------------------------------------------------------ */
const CHECKOUT_URL = ""; // URL do checkout da Eduzz. Vazio = botão desativado
const VIDEO_EMBED_URL = ""; // ex.: "https://www.youtube.com/embed/XXXX". Vazio = bloco oculto
const PHOTO_COUCH = ""; // arquivo da foto horizontal no divã (pasta public). Ex.: "jorge-divan.webp". Vazio = oculto
const GTM_ID = ""; // ex.: "GTM-XXXXXXX"
const GOOGLE_ADS_ID = ""; // ex.: "AW-XXXXXXXXXX"

// Depoimentos de LEITORES do material (vazio = bloco oculto)
const TESTIMONIALS: { text: string; name: string }[] = [];

const base = (import.meta as any).env?.BASE_URL ?? "/";
const asset = (file: string) => `${base}${file}`;

const INK = "text-[#1b2440]";
const HEAD = { fontFamily: '"Bricolage Grotesque", system-ui, sans-serif' };
const BODY = { fontFamily: '"Source Serif 4", Georgia, serif' };

/* ------------------------------------------------------------------ */
/* CONTEÚDO                                                            */
/* ------------------------------------------------------------------ */
const modules = [
  ["Por que a relação continua na sua mente", "Saudade não é ordem para voltar. Descubra de que, exatamente, você sente falta."],
  ["Quando o outro ocupa um lugar grande demais", "Como a relação virou medida do seu valor, e como recuperar a sua própria régua."],
  ["Quando a relação fica difícil de entender", "Alternância, culpa e invalidação: um mapa para separar conflito, desgaste, controle e risco."],
  ["Quando uma explicação ajuda (e quando limita)", "Usar o rótulo “narcisista” e a história de vítima e vilão sem ficar preso neles."],
  ["O que essa história ainda não inclui", "Olhar a própria parte sem transformar isso em autopunição."],
  ["Fechar não é descobrir tudo", "Elaborar sem depender de confissão, de pedido de desculpas ou de uma última explicação."],
];

const forWho = [
  "Terminou a relação, mas ela continua acontecendo na sua cabeça.",
  "Ainda está na relação e quer entender o que está vivendo.",
  "Mantém contato por causa de filhos, família ou trabalho.",
  "Sente culpa por ter ficado, voltado ou reagido mal.",
  "Percebeu que deixou de confiar na própria percepção.",
];

const faqs = [
  ["Isso substitui terapia?", "Não, e não pretende. É um material de leitura reflexiva. Algumas perguntas rendem mais dentro de um processo terapêutico, e o próprio material diz quais."],
  ["Serve se eu ainda estou na relação?", "Serve, desde que não haja ameaça, violência, perseguição ou medo de retaliação. Se houver, a prioridade é segurança, e o material explica por quê."],
  ["Foi eu quem terminou. Serve?", "Sim. Quem termina também carrega a relação na cabeça, e muitas vezes com mais culpa."],
  ["É um teste para saber se meu ex é narcisista?", "Não. Ninguém diagnostica outra pessoa lendo um texto, nem este material. Ele ajuda a observar comportamentos e efeitos, que é mais útil do que um rótulo."],
  ["Como eu acesso?", "Depois da compra aprovada, o acesso é imediato pela área de membros (Alpaclass), no celular ou no computador."],
  ["Quanto tempo leva para ler?", "Cerca de 1 hora de leitura no total. Mas foi pensado para ser lido em partes, um módulo por vez, no seu ritmo."],
  ["Serve só para relação amorosa?", "O foco é a relação amorosa, mas os conceitos também ajudam em vínculos familiares e de trabalho, e os exemplos incluem esses contextos. Serve para qualquer pessoa, em relações com qualquer gênero."],
  ["E se eu não gostar?", "Você tem 7 dias de garantia pela Eduzz. Se não fizer sentido para você, o valor é devolvido."],
  ["Pode mexer com emoções difíceis?", "Pode. Vá no seu ritmo, pare quando precisar e, se algo desorganizar, leve para um profissional de confiança."],
];

/* ------------------------------------------------------------------ */
/* RASTREAMENTO (só ativa se os IDs forem preenchidos)                 */
/* ------------------------------------------------------------------ */
function track(event: string, params: Record<string, unknown> = {}) {
  const w = window as any;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}

function addScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function useSetup() {
  useEffect(() => {
    document.title = "Afinal, o que significa “superar” uma relação? | Jorge Dias";
    const setMeta = (name: string, content: string) => {
      let m = document.querySelector(`meta[name="${name}"]`);
      if (!m) {
        m = document.createElement("meta");
        m.setAttribute("name", name);
        document.head.appendChild(m);
      }
      m.setAttribute("content", content);
    };
    setMeta("description", "Material de leitura reflexiva sobre relações que continuam na mente depois do fim. Por Jorge Dias, psicólogo.");
    setMeta("robots", "noindex, nofollow, noarchive");

    const font = document.createElement("link");
    font.rel = "stylesheet";
    font.href =
      "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap";
    document.head.appendChild(font);

    const w = window as any;
    w.dataLayer = w.dataLayer || [];
    if (GTM_ID) {
      w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      addScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`);
    }
    if (GOOGLE_ADS_ID) {
      addScript(`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`);
      w.gtag = function () {
        w.dataLayer.push(arguments);
      };
      w.gtag("js", new Date());
      w.gtag("config", GOOGLE_ADS_ID);
    }
  }, []);
}

/* ------------------------------------------------------------------ */
/* COMPONENTES                                                         */
/* ------------------------------------------------------------------ */
function Cta({ where, label = "Quero ler o material", className = "" }: { where: string; label?: string; className?: string }) {
  const cls = `inline-flex w-full items-center justify-center rounded-xl px-7 py-4 text-center text-base font-bold leading-tight transition focus:outline-none focus-visible:ring-4 focus-visible:ring-[#ffe066] sm:w-auto ${className}`;
  if (!CHECKOUT_URL) {
    return (
      <button type="button" disabled aria-disabled="true" style={HEAD} className={`${cls} cursor-not-allowed bg-[#1b2440]/15 text-[#1b2440]/55`}>
        Disponível em breve
      </button>
    );
  }
  return (
    <a
      href={CHECKOUT_URL}
      target="_blank"
      rel="noopener noreferrer"
      style={HEAD}
      onClick={() => track("cta_click", { where })}
      className={`${cls} bg-[#2d4fe0] text-white shadow-[0_6px_0_#16286f] hover:translate-y-[2px] hover:shadow-[0_4px_0_#16286f]`}
    >
      {label}
    </a>
  );
}

function Note() {
  return <p className="mt-4 text-sm text-[#1b2440]/65">Leitura em texto · acesso imediato · garantia de 7 dias</p>;
}

function Block({ children, tone = "paper", id }: { children: ReactNode; tone?: "paper" | "white" | "ink"; id?: string }) {
  const bg = tone === "ink" ? "bg-[#1b2440] text-[#f4f7fb]" : tone === "white" ? "bg-white" : "bg-[#f4f7fb]";
  return (
    <section id={id} className={`${bg} px-5 py-14 md:py-20`}>
      <div className="mx-auto max-w-[680px]">{children}</div>
    </section>
  );
}

function H2({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <h2 style={HEAD} className={`mb-6 mt-0 text-[1.8rem] font-extrabold leading-[1.1] tracking-tight md:text-[2.4rem] ${light ? "text-white" : INK}`}>
      {children}
    </h2>
  );
}

function P({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`mb-5 text-[1.075rem] leading-[1.75] md:text-[1.15rem] ${light ? "text-[#f4f7fb]/90" : "text-[#1b2440]/90"}`}>{children}</p>;
}

function Mark({ children }: { children: ReactNode }) {
  return <mark className="bg-[linear-gradient(transparent_58%,#ffe066_58%)] px-0.5 text-inherit">{children}</mark>;
}

/* ------------------------------------------------------------------ */
/* PÁGINA                                                              */
/* ------------------------------------------------------------------ */
export default function SalesLetter() {
  useSetup();
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBar(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={BODY} className={`min-h-screen bg-[#f4f7fb] pb-24 ${INK} selection:bg-[#ffe066]`}>
      {/* TOPO */}
      <header className="bg-[#f4f7fb] px-5 pt-5">
        <p style={HEAD} className="mx-auto mb-0 max-w-[680px] text-sm font-bold">
          Jorge Dias <span className="font-medium opacity-60">· Psicólogo · CRP 08/31462</span>
        </p>
      </header>

      <main>
        {/* HERO */}
        <section className="px-5 pb-14 pt-10 md:pb-20 md:pt-14">
          <div className="mx-auto max-w-[680px]">
            <h1 style={HEAD} className="mb-6 mt-0 text-[2.25rem] font-extrabold leading-[1.05] tracking-tight text-[#1b2440] md:text-[3.3rem]">
              Por que uma relação que te fez mal não sai da sua cabeça?
            </h1>
            <p className="mb-7 text-[1.15rem] leading-[1.6] text-[#1b2440]/80 md:text-[1.3rem]">
              Não é falta de força de vontade. Neste material de leitura em 6 módulos, um psicólogo explica o que mantém a relação viva na sua mente e como elaborar isso sem depender de desculpa, explicação ou confissão de ninguém.
            </p>

            {VIDEO_EMBED_URL && (
              <div className="mb-7 aspect-video w-full overflow-hidden rounded-xl bg-[#1b2440]">
                <iframe src={VIDEO_EMBED_URL} title="Apresentação do material" className="h-full w-full" allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen loading="lazy" />
              </div>
            )}

            <Cta where="hero" label="Quero entender o que me prende" />
            <Note />

            <div className="mt-8 flex items-center gap-3 border-t border-[#1b2440]/15 pt-5">
              <img src={asset("jorge-hero-clinic-circle.webp")} alt="Jorge Dias, psicólogo" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
              <p className="mb-0 text-sm leading-snug">
                <strong>Jorge Dias</strong>, psicólogo, autor do material.
                <br />
                <span className="text-[#1b2440]/65">Mais de 4.000 atendimentos, com foco em relações tóxicas e abusivas.</span>
              </p>
            </div>
          </div>
        </section>

        {/* IDENTIFICAÇÃO */}
        <Block tone="white">
          <H2>Já faz um tempo. E mesmo assim:</H2>
          <ul className="mb-7 space-y-3 pl-0">
            {[
              "você abre uma conversa antiga “só pra ver uma coisa”;",
              "ensaia no chuveiro a resposta perfeita que nunca vai dar;",
              "sente raiva de manhã e saudade à noite, e às vezes as duas juntas;",
              "se pergunta se o problema era a relação ou era você.",
            ].map(t => (
              <li key={t} className="list-none border-l-4 border-[#ffe066] pl-4 text-[1.075rem] leading-[1.65] md:text-[1.15rem]">
                {t}
              </li>
            ))}
          </ul>
          <P>
            Aí alguém, com a melhor das intenções, diz: <em>“Você precisa superar.”</em> Como se superar fosse um botão. Como se a cabeça tivesse a função “excluir contato” (spoiler: não tem).
          </P>
          <P>
            Se isso soa familiar, a primeira coisa que você precisa saber é esta: <Mark>nada está errado com você.</Mark> Existe uma explicação para isso, e ela é bem menos dramática do que parece.
          </P>
        </Block>

        {/* MECANISMO */}
        <Block>
          <H2>A relação virou uma aba que não termina de carregar</H2>
          <div className="mb-8 border-b border-[#1b2440]/25">
            <div className="flex w-fit max-w-full items-center gap-3 rounded-t-xl border border-b-0 border-[#1b2440]/25 bg-white px-4 py-3">
              <span aria-hidden className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-[#2d4fe0] border-t-transparent motion-reduce:animate-none" />
              <span className="truncate text-sm">o_que_aconteceu_de_verdade — carregando…</span>
              <span aria-hidden className="text-[#1b2440]/40">×</span>
            </div>
          </div>
          <P>
            Você já fechou a janela. Bloqueou o contato, mudou a rotina, seguiu a vida. Mas lá no fundo tem uma aba ainda carregando, com aquele ícone girando.
          </P>
          <P>
            O que mantém essa aba aberta quase nunca é só saudade. É <strong>pergunta sem resposta</strong>: qual das duas versões era a verdadeira? Eu exagerei? Será que algum dia vai reconhecer o que fez? Enquanto a história não fecha, a mente continua clicando em “recarregar”.
          </P>
          <P>
            É por isso que “esquece” não funciona: não dá para esquecer o que ainda está sendo investigado. E é por isso que este material não ensina a apagar ninguém. Ele mostra como <Mark>investigar direito</Mark> o que está dentro dessa aba, do jeito que um psicólogo faria no consultório, só que no seu ritmo.
          </P>
        </Block>

        {/* PRODUTO */}
        <Block tone="white">
          <H2>A terapia por dentro, em um material para reler quando precisar</H2>
          {PHOTO_COUCH && (
            <img src={asset(PHOTO_COUCH)} alt="Jorge Dias no divã do consultório, olhando pela janela" loading="lazy" decoding="async" className="mb-6 h-56 w-full rounded-xl object-cover md:h-72" />
          )}
          <P>
            Quem nunca fez terapia costuma imaginar que o psicólogo entrega uma explicação secreta no final, tipo desfecho de filme de mistério. Na prática, é mais lento, mais contraditório e muito mais humano.
          </P>
          <P>
            Neste material eu abro esse processo para um único tema: a relação que não sai da cabeça. Você acompanha o raciocínio, as perguntas, as armadilhas em que quase todo mundo cai e os exercícios de observação, tudo em linguagem direta, sem jargão.
          </P>
          <P>
            <strong>Um aviso de honestidade:</strong> o ser humano e a psicoterapia são complexos demais para caber em um texto. Este material é uma parte de um único assunto, entre muitos que atravessam um processo clínico. Só que é uma parte inteira, aberta do começo ao fim: o percurso que, no consultório, leva várias sessões, pelo preço de uma.
          </P>
          <div className="mb-8 mt-8 rounded-xl border-2 border-[#1b2440] bg-white p-5">
            <h3 style={HEAD} className="mb-3 mt-0 text-lg font-bold text-[#1b2440]">O que você recebe, sem rodeios</h3>
            <ul className="mb-0 space-y-2 pl-0 text-[1rem] leading-[1.6]">
              {[
                "6 módulos de leitura em texto, cerca de 1 hora no total, para ler em partes.",
                "Uma forma de descobrir de que, exatamente, você sente falta: da pessoa, da rotina, do futuro imaginado ou de quem você era na relação.",
                "Um mapa de observação para diferenciar conflito, desgaste, controle, invalidação e risco.",
                "Critérios para distinguir elaboração de ruminação, e orientações sobre contato necessário (filhos, trabalho, família).",
                "Exercícios de autorreflexão com perguntas guiadas em cada módulo.",
                "Orientações de segurança e contatos de apoio, caso exista risco.",
              ].map(t => (
                <li key={t} className="flex list-none gap-3">
                  <span aria-hidden className="font-bold text-[#2d4fe0]">✓</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <ol className="mb-8 mt-8 space-y-4 pl-0">
            {modules.map(([title, text], i) => (
              <li key={title} className="flex list-none gap-4 rounded-xl border border-[#1b2440]/15 bg-[#f4f7fb] p-4">
                <span style={HEAD} className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1b2440] text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 style={HEAD} className="mb-1 mt-0 text-[1.05rem] font-bold leading-snug text-[#1b2440]">
                    {title}
                  </h3>
                  <p className="mb-0 text-[0.98rem] leading-[1.55] text-[#1b2440]/75">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <P>
            <strong>Formato:</strong> leitura em texto, com acesso imediato pela área de membros, no celular ou no computador.
          </P>
          <Cta where="modulos" label="Quero o percurso completo" />
          <Note />
        </Block>

        {/* TRECHO */}
        <Block>
          <H2>Conheça a Ana, cuja cabeça se recusa a arquivar o caso</H2>
          <blockquote className="mb-6 ml-0 rounded-xl border-l-4 border-[#2d4fe0] bg-white p-6 text-[1.05rem] leading-[1.75] shadow-sm md:text-[1.12rem]">
            <p>
              Durante a relação, o parceiro da Ana funcionava como um interruptor com defeito: carinho intenso num dia, frieza polar no outro. Quando ela perguntava o que estava acontecendo, ouvia que estava exagerando. Quando se afastava, ele voltava dizendo que nunca tinha amado ninguém daquele jeito.
            </p>
            <p>
              Aí acabou. E a Ana nem queria necessariamente voltar. Ela queria resolver uma dúvida que parecia simples: <em>qual dos dois era o verdadeiro?</em> O carinhoso do começo ou o gelado dos últimos meses?
            </p>
            <p className="mb-0">
              A cabeça dela tentou resolver do único jeito que conhece: revendo as provas. De novo. E mais uma vez. Com a dedicação de quem acha que na décima revisão vai aparecer uma cena que ninguém tinha visto. O problema é que a Ana tinha dois arquivos que não cabiam na mesma pasta, e nenhuma cabeça gosta de pasta que não fecha.
            </p>
          </blockquote>
          <P>
            O Módulo 1 mostra por que isso acontece e o que fazer quando os dois arquivos não cabem na mesma pasta.
          </P>
          <P>
            (Os exemplos do material são situações compostas, criadas para fins educativos. Não são pacientes reais.)
          </P>
        </Block>

        {/* AUTOR */}
        <Block tone="white">
          <picture>
            <source media="(max-width: 767px)" srcSet={asset("jorge-banner-frontal-mobile.webp")} />
            <img src={asset("jorge-banner-frontal.webp")} alt="Jorge Dias, psicólogo, pensativo" loading="lazy" decoding="async" className="mb-6 h-60 w-full rounded-xl object-cover object-[75%_30%] md:h-72" />
          </picture>
          <H2>Quem escreve</H2>
          <P>
            Sou Jorge Dias, psicólogo (CRP 08/31462), formado pela UEL em 2019. Atendo desde 2022, com foco em relações tóxicas, abusivas e narcisistas, e já passei de 4.000 atendimentos. Tenho pós-graduação em Neuropsicologia, Existencialismo fenomenológico e Transtornos de personalidade.
          </P>
          <P>
            Quase toda semana alguém me faz a mesma pergunta: “eu sei que me fez mal, então por que não consigo parar de pensar?”. Escrevi este material para responder isso com calma, e do jeito mais honesto que consegui.
          </P>
        </Block>

        {/* PARA QUEM */}
        <Block>
          <H2>Para quem é (e para quem não é)</H2>
          <ul className="mb-7 space-y-3 pl-0">
            {forWho.map(t => (
              <li key={t} className="flex list-none gap-3 text-[1.05rem] leading-[1.6]">
                <span aria-hidden className="font-bold text-[#2d4fe0]">✓</span>
                {t}
              </li>
            ))}
          </ul>
          <P>
            <strong>Não é para quem</strong> está em crise aguda, sofrendo ameaça ou violência: nesses casos a prioridade é segurança, e você encontra os contatos no fim da página. Também não é teste de narcisismo, não faz diagnóstico de ninguém e não substitui psicoterapia.
          </P>
        </Block>

        {/* OFERTA */}
        <Block tone="ink" id="oferta">
          <H2 light>Seu acesso ao material</H2>
          <P light>
            Elaborar um único tema como esse, no consultório, costuma levar várias sessões. Aqui você leva o percurso inteiro desse tema pelo valor de <strong className="text-white">uma sessão</strong>, o mesmo que cobro por 50 minutos de atendimento, e ainda pode reler quando a pergunta voltar às duas da manhã.
          </P>
          <div className="mb-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-white/25 p-4">
              <p style={HEAD} className="mb-2 mt-0 text-sm font-bold text-[#ffe066]">No consultório</p>
              <p className="mb-0 text-[0.98rem] leading-[1.55] text-[#f4f7fb]/85">Um tema, várias sessões de 50 minutos, R$ 130 cada.</p>
            </div>
            <div className="rounded-xl bg-[#2d4fe0] p-4">
              <p style={HEAD} className="mb-2 mt-0 text-sm font-bold text-[#ffe066]">Neste material</p>
              <p className="mb-0 text-[0.98rem] leading-[1.55] text-white">O percurso desse tema, R$ 130 uma única vez, para reler sempre.</p>
            </div>
          </div>
          <div className="mb-6 rounded-2xl bg-white p-6 text-[#1b2440]">
            <p style={HEAD} className="mb-1 text-5xl font-extrabold">R$ 130</p>
            <p className="mb-5 text-sm text-[#1b2440]/70">à vista ou parcelado, nas condições do checkout da Eduzz</p>
            <ul className="mb-6 space-y-2 pl-0 text-[1rem]">
              {["6 módulos de leitura em texto (cerca de 1 hora)", "Mapa de observação e exercícios de autorreflexão", "Acesso imediato pelo celular ou computador", "Garantia de 7 dias pela Eduzz"].map(t => (
                <li key={t} className="flex list-none gap-3">
                  <span aria-hidden className="font-bold text-[#2d4fe0]">✓</span>
                  {t}
                </li>
              ))}
            </ul>
            <Cta where="oferta" label="Quero meu acesso por R$ 130" />
            <Note />
          </div>
          <P light>
            <strong className="text-white">Garantia de 7 dias:</strong> leia com calma e, se concluir que não é para você, peça o reembolso pela Eduzz. Sem burocracia.
          </P>
        </Block>

        {/* DEPOIMENTOS (aparece só quando preenchido) */}
        {TESTIMONIALS.length > 0 && (
          <Block tone="white">
            <H2>O que leitores dizem</H2>
            {TESTIMONIALS.map(t => (
              <figure key={t.name} className="mb-5 ml-0 rounded-xl bg-[#f4f7fb] p-5">
                <blockquote className="m-0 text-[1.05rem] leading-[1.65]">“{t.text}”</blockquote>
                <figcaption className="mt-3 text-sm font-bold">{t.name}</figcaption>
              </figure>
            ))}
          </Block>
        )}

        {/* FAQ */}
        <Block>
          <H2>Perguntas frequentes</H2>
          <div className="space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="group rounded-xl border border-[#1b2440]/15 bg-white p-4">
                <summary style={HEAD} className="flex cursor-pointer list-none items-center justify-between gap-4 text-[1.02rem] font-bold leading-snug">
                  {q}
                  <span aria-hidden className="text-2xl font-light text-[#2d4fe0] transition-transform group-open:rotate-45 motion-reduce:transition-none">+</span>
                </summary>
                <p className="mb-0 mt-3 text-[1rem] leading-[1.65] text-[#1b2440]/80">{a}</p>
              </details>
            ))}
          </div>
        </Block>

        {/* FECHAMENTO */}
        <Block tone="white">
          <H2>Lembra da aba que não para de carregar?</H2>
          <P>
            Você pode continuar clicando em “recarregar” e esperando que desta vez a página abra. Ou pode finalmente olhar o que está lá dentro.
          </P>
          <P>
            Superar talvez não seja apagar uma pessoa da memória. Talvez seja <Mark>conseguir lembrar sem se abandonar no caminho.</Mark>
          </P>
          <Cta where="fechamento" label="Quero fechar essa aba" />
          <Note />
          <p className="mt-8 text-[1rem] leading-[1.65] text-[#1b2440]/80">
            <strong>P.S.</strong> Você não precisa terminar o material dizendo “agora entendi tudo”. O objetivo é trocar as perguntas que te prendem por perguntas que te movem. E se não fizer sentido, são 7 dias de garantia.
          </p>
        </Block>

        {/* SEGURANÇA */}
        <section className="bg-[#fff6d6] px-5 py-10">
          <div className="mx-auto max-w-[680px] text-[0.98rem] leading-[1.65]">
            <h2 style={HEAD} className="mb-3 mt-0 text-lg font-bold text-[#1b2440]">Se existe risco, a prioridade é segurança</h2>
            <p className="mb-3">
              Se há ameaça, perseguição, violência, controle financeiro, isolamento, monitoramento ou medo de retaliação, você não precisa entender a relação inteira antes de pedir ajuda. Não use este material para confrontar alguém ameaçador.
            </p>
            <p className="mb-0">
              <strong>Ligue 180</strong> (violência contra a mulher) · <strong>190</strong> (emergência) · <strong>CVV 188</strong> (apoio emocional, 24h).
            </p>
          </div>
        </section>
      </main>

      {/* RODAPÉ */}
      <footer className="px-5 py-8 text-center text-xs leading-relaxed text-[#1b2440]/70">
        <p className="mb-1 font-bold">Jorge Dias · Psicólogo · CRP 08/31462</p>
        <p className="mb-3">Material psicoeducativo. Não substitui psicoterapia, avaliação psicológica ou atendimento em situações de risco.</p>
        <p className="mb-0 space-x-4">
          <Link href="/politica-privacidade">Privacidade</Link>
          <Link href="/termos-uso">Termos</Link>
        </p>
      </footer>

      {/* BARRA FIXA MOBILE */}
      <div
        className={`fixed inset-x-0 bottom-0 z-50 border-t border-[#1b2440]/15 bg-white/95 px-4 py-3 backdrop-blur transition-transform duration-300 motion-reduce:transition-none md:hidden ${showBar ? "translate-y-0" : "translate-y-full"}`}
      >
        <div className="flex items-center gap-3">
          <p style={HEAD} className="mb-0 shrink-0 text-lg font-extrabold">R$ 130</p>
          <Cta where="barra_fixa" label="Quero meu acesso" className="!py-3 !text-sm" />
        </div>
      </div>
    </div>
  );
}
