import { useEffect, type ReactNode } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  HeartHandshake,
  Lightbulb,
  LockKeyhole,
  MessageCircle,
  ShieldAlert,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";

/**
 * URL do checkout da Eduzz.
 *
 * O produto ainda não tinha uma URL pública no momento da implementação.
 * Quando ela existir, basta substituir a string abaixo: todos os CTAs passam
 * automaticamente a apontar para o checkout, sem alterar a copy da página.
 */
const CHECKOUT_URL = "";

const topics = [
  {
    number: "01",
    title: "Por que a relação continua na mente",
    text: "A relação pode ter acabado por fora e continuar acontecendo por dentro, entre conversas imaginárias, saudade, raiva e perguntas que nunca encontraram um lugar.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Saudade não é uma ordem para voltar",
    text: "Às vezes você sente falta da rotina, da esperança, da intimidade ou da versão de você que existia ali — e não necessariamente da relação como ela era.",
    icon: HeartHandshake,
  },
  {
    number: "03",
    title: "Quando o outro ocupa espaço demais",
    text: "Vamos observar como uma relação pode participar da identidade e virar uma medida do seu valor, das suas escolhas e da forma como você enxerga a si mesmo.",
    icon: UserRound,
  },
  {
    number: "04",
    title: "Comportamentos sem rótulos apressados",
    text: "Narcisismo, invalidação, controle e abuso aparecem como lentes de observação — não como um teste para diagnosticar você ou outra pessoa.",
    icon: Lightbulb,
  },
  {
    number: "05",
    title: "Responsabilidade sem transformar tudo em culpa",
    text: "Reconhecer o que foi seu não apaga o que fizeram com você. A proposta é diferenciar participação, reação, defesa e dano, respeitando o contexto de cada história.",
    icon: Sparkles,
  },
  {
    number: "06",
    title: "Elaborar sem depender da validação do outro",
    text: "A elaboração não precisa esperar uma confissão, uma explicação perfeita ou a mudança de quem te machucou. Ela começa quando você pode voltar a construir sua própria referência.",
    icon: BookOpen,
  },
];

const audience = [
  "Terminou uma relação, mas ainda se sente preso ao que aconteceu.",
  "Ainda está na relação e tenta entender o que está vivendo.",
  "Mantém contato por causa de filhos, família, trabalho ou dependência financeira.",
  "Sente culpa por ter permanecido, voltado ou reagido de um jeito que não reconhece.",
  "Percebeu que deixou de confiar na própria percepção.",
  "Quer refletir com mais calma antes de tomar decisões sobre uma relação difícil.",
];

function Meta() {
  useEffect(() => {
    document.title =
      "Afinal, o que significa superar uma relação? | Jorge Dias";

    const description =
      "Um material psicoeducativo, em primeira pessoa, sobre relações difíceis, saudade, responsabilidade e elaboração — sem diagnósticos ou promessas milagrosas.";
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute("content", description);

    let metaRobots = document.querySelector('meta[name="robots"]');
    if (!metaRobots) {
      metaRobots = document.createElement("meta");
      metaRobots.setAttribute("name", "robots");
      document.head.appendChild(metaRobots);
    }
    metaRobots.setAttribute("content", "noindex, nofollow, noarchive");
  }, []);

  return null;
}

function CheckoutButton({ className = "" }: { className?: string }) {
  const baseClass = `inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-center text-sm font-semibold text-white shadow-lg shadow-accent/20 transition hover:-translate-y-0.5 hover:bg-[#783543] focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 ${className}`;

  if (CHECKOUT_URL) {
    return (
      <a
        href={CHECKOUT_URL}
        target="_blank"
        rel="noreferrer"
        className={baseClass}
      >
        Quero acessar o material <ArrowRight size={17} />
      </a>
    );
  }

  return (
    <a href="#investimento" className={baseClass}>
      Quero conhecer o material <ArrowRight size={17} />
    </a>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="mb-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
      <span className="h-px w-7 bg-accent" />
      {children}
    </span>
  );
}

export default function SalesLetter() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#fbf8f5] text-[#40373a] selection:bg-[#8c3f4f]/20">
      <Meta />

      <header className="border-b border-[#ded1d4]/60 bg-[#fbf8f5]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-10">
          <Link
            href="/"
            className="font-display text-lg font-semibold text-[#203c3d]"
          >
            Jorge Dias
            <span className="ml-2 hidden text-xs font-normal text-[#76686b] sm:inline">
              Psicólogo · CRP 08/31462
            </span>
          </Link>
          <a
            href="#investimento"
            className="rounded-full border border-[#203c3d]/20 px-4 py-2 text-xs font-semibold text-[#203c3d] transition hover:border-[#8c3f4f] hover:text-[#8c3f4f]"
          >
            Ver investimento
          </a>
        </div>
      </header>

      <main>
        <section className="relative bg-[#203c3d] text-[#fbfaf7]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.12),transparent_32%),linear-gradient(135deg,transparent_55%,rgba(140,63,79,0.28))]" />
          <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
            <div className="max-w-4xl">
              <p className="mb-7 text-xs font-bold uppercase tracking-[0.22em] text-[#ead9d1]">
                Um material psicoeducativo sobre relações difíceis
              </p>
              <h1 className="max-w-4xl font-display text-5xl leading-[0.98] text-[#fbfaf7] sm:text-6xl md:text-8xl">
                Afinal, o que significa “superar” uma relação?
              </h1>
              <p className="mt-7 max-w-2xl font-display text-2xl leading-snug text-[#ead9d1] md:text-3xl">
                Um caminho para entender por que algumas relações terminam, mas
                continuam dentro da gente.
              </p>
              <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                <CheckoutButton />
                <span className="max-w-xs text-sm leading-relaxed text-[#fbfaf7]/60">
                  Leia no seu ritmo. Sem respostas prontas, diagnósticos ou
                  promessas de cura rápida.
                </span>
              </div>
            </div>
          </div>
          <div className="relative h-10 bg-[#fbf8f5] [clip-path:polygon(0_100%,100%_0,100%_100%)]" />
        </section>

        <section className="mx-auto max-w-3xl px-5 py-16 md:px-10 md:py-24">
          <SectionLabel>Talvez você conheça esta sensação</SectionLabel>
          <div className="space-y-5 text-lg leading-relaxed text-[#40373a]/85 md:text-xl">
            <p>
              Você terminou a relação. Ou talvez ainda esteja tentando terminar.
              Entendeu que ela não faz bem, mas continua preso à pessoa, com
              aquela sensação de que “a conta não fecha”. Tem algo que te
              prende, mas é difícil entender exatamente o que.
            </p>
            <p>
              Você lembra de conversas antigas, pensa no que deveria ter dito,
              imagina como seria se a pessoa reconhecesse os próprios erros.
              Sente raiva pela manhã e saudade à noite.
            </p>
            <p className="font-display text-2xl font-semibold leading-snug text-[#203c3d] md:text-3xl">
              Aí alguém diz: “Você precisa superar.”
            </p>
            <p>
              Como se superar fosse apertar um botão. Como se fosse possível
              simplesmente decidir que aquela pessoa não existe mais.
            </p>
            <p>Mas talvez a pergunta seja outra:</p>
          </div>
          <blockquote className="my-10 border-l-4 border-[#8c3f4f] bg-[#f0e7e8]/50 px-6 py-6 font-display text-3xl italic leading-tight text-[#8c3f4f] md:px-10 md:text-4xl">
            Afinal, o que significa “superar” uma relação?
          </blockquote>
          <div className="space-y-5 text-lg leading-relaxed text-[#40373a]/85 md:text-xl">
            <p>
              Significa nunca mais pensar nela? Parar de sentir saudade?
              Perdoar? Esquecer? Talvez você já tenha visto alguma frase dizendo
              que superar é conseguir lembrar da relação sem abandonar ou
              machucar a si mesmo.
            </p>
            <p className="font-semibold text-[#203c3d]">
              Mas como se chega nessa parte?
            </p>
          </div>
        </section>

        <section className="bg-white px-5 py-16 md:px-10 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.82fr_1.18fr] md:items-start md:gap-20">
            <div className="md:sticky md:top-10">
              <SectionLabel>Por que eu criei este material</SectionLabel>
              <h2 className="mt-1 font-display text-4xl leading-tight text-[#203c3d] md:text-5xl">
                Eu quis abrir uma conversa que costuma ficar escondida.
              </h2>
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-[#40373a]/85">
              <p>
                Eu produzi este material justamente para te ajudar a pensar
                sobre isso. Não como quem entrega uma resposta pronta, mas como
                quem puxa uma cadeira e diz: vamos olhar com mais calma para o
                que aconteceu aqui?
              </p>
              <p>
                Sou <strong className="text-[#203c3d]">Jorge Dias</strong>,
                psicólogo formado pela UEL em 2019, com CRP ativo{" "}
                <strong className="text-[#203c3d]">08/31462</strong>. Tenho três
                anos de experiência profissional e já realizei mais de mil
                atendimentos. Nesse caminho, trabalhei com avaliação
                psicológica, cuidados humanizados em saúde e atendimento de
                casais.
              </p>
              <p>
                No atendimento psicológico online, acompanho pessoas
                individualmente e também casais — sempre respeitando a história,
                o contexto e o ritmo de cada processo.
              </p>
              <p>
                Hoje também atendo brasileiros que vivem fora do país —
                incluindo pessoas em Lisboa e Porto e um casal na Austrália. Em
                cada contexto, aparece uma versão diferente da mesma
                dificuldade: pessoas tentando entender o que sentiram, o que
                fizeram, o que suportaram e o que ainda desejam construir.
              </p>
              <p>
                Muitas pessoas não sabem como funciona um processo terapêutico.
                Imaginam que existe uma explicação escondida que o psicólogo
                entrega no fim, como quem revela a solução de um enigma. Na
                prática, a elaboração costuma ser mais lenta, mais contraditória
                e mais humana do que isso.
              </p>
              <p>
                Por isso, pelo valor de uma sessão de psicoterapia, resolvi
                demonstrar como pode ser investigar um tema único: aquela pessoa
                que nunca sai da mente e o peso daquela relação que ainda
                machuca.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#f0e7e8]/45 px-5 py-16 md:px-10 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <SectionLabel>O que você vai encontrar</SectionLabel>
              <h2 className="font-display text-4xl leading-tight text-[#203c3d] md:text-5xl">
                Não é um manual para apagar alguém. É um percurso para trocar
                algumas perguntas.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-[#40373a]/75">
                Ao longo do material, eu apresento exemplos, explicações e
                perguntas de autorreflexão. A ideia não é você terminar dizendo
                “agora entendi tudo”. Talvez isso nem seja possível — e tudo
                bem.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {topics.map(topic => {
                const Icon = topic.icon;
                return (
                  <article
                    key={topic.number}
                    className="rounded-2xl border border-[#ded1d4] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md md:p-7"
                  >
                    <div className="mb-6 flex items-center justify-between">
                      <span className="font-display text-3xl text-[#8c3f4f]/45">
                        {topic.number}
                      </span>
                      <Icon
                        size={22}
                        className="text-[#8c3f4f]"
                        strokeWidth={1.6}
                      />
                    </div>
                    <h3 className="mb-3 font-display text-2xl leading-tight text-[#203c3d]">
                      {topic.title}
                    </h3>
                    <p className="mb-0 text-sm leading-relaxed text-[#40373a]/70">
                      {topic.text}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#203c3d] px-5 py-16 text-[#fbfaf7] md:px-10 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_0.92fr] md:items-center md:gap-20">
            <div>
              <SectionLabel>Uma parte importante do caminho</SectionLabel>
              <h2 className="font-display text-4xl leading-tight text-[#fbfaf7] md:text-5xl">
                Reconhecer o dano não exige transformar a história inteira em
                uma caricatura.
              </h2>
              <div className="mt-7 space-y-5 text-lg leading-relaxed text-[#fbfaf7]/78">
                <p>
                  Talvez você tenha sido chamado de exagerado, ingrato, louco ou
                  responsável por tudo. Nesse caso, nomear uma dinâmica
                  prejudicial pode ser necessário. Você não precisa abandonar a
                  palavra “vítima” para começar a se recuperar.
                </p>
                <p>
                  Ao mesmo tempo, uma história de vilão e vítima pode virar uma
                  explicação que não comporta mais nada. Falar de complexidade
                  não significa dizer que os dois fizeram a mesma coisa. Também
                  não significa distribuir a culpa em partes iguais.
                </p>
                <p>
                  Significa poder reconhecer o que fizeram com você e, quando
                  houver espaço e segurança, investigar o que ainda está sob sua
                  responsabilidade — sem transformar essa investigação em
                  autopunição.
                </p>
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-7 md:p-9">
              <p className="mb-6 font-display text-2xl leading-snug text-[#ead9d1] md:text-3xl">
                “Eu também errei” não quer dizer “as responsabilidades são
                iguais”.
              </p>
              <ul className="space-y-4 text-sm leading-relaxed text-[#fbfaf7]/75">
                <li className="flex gap-3">
                  <Check className="mt-0.5 shrink-0 text-[#ead9d1]" size={18} />{" "}
                  Você pode ter gritado depois de ser pressionado sem ter
                  causado a pressão.
                </li>
                <li className="flex gap-3">
                  <Check className="mt-0.5 shrink-0 text-[#ead9d1]" size={18} />{" "}
                  Você pode ter permanecido por medo, dependência ou esperança
                  sem ter consentido com tudo.
                </li>
                <li className="flex gap-3">
                  <Check className="mt-0.5 shrink-0 text-[#ead9d1]" size={18} />{" "}
                  Você pode reconhecer uma defesa sua sem se declarar igual a
                  quem te feriu.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 md:px-10 md:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="mb-10 max-w-2xl">
              <SectionLabel>O que você não vai encontrar</SectionLabel>
              <h2 className="font-display text-4xl leading-tight text-[#203c3d] md:text-5xl">
                Honestidade também é dizer o que este material não pode fazer.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "Não é um teste para descobrir se alguém é narcisista.",
                "Não é terapia gravada nem acompanhamento individual.",
                "Não diagnostica você, seu parceiro ou qualquer outra pessoa.",
                "Não substitui psicoterapia, avaliação psicológica ou uma rede de proteção.",
                "Não promete cura, esquecimento rápido, reaproximação ou resolução completa da história.",
                "Não entrega um passo a passo para decidir se você deve ficar ou terminar.",
              ].map(item => (
                <div
                  key={item}
                  className="flex gap-3 rounded-2xl border border-[#ded1d4] bg-white p-5 shadow-sm"
                >
                  <X className="mt-0.5 shrink-0 text-[#8c3f4f]" size={20} />
                  <p className="mb-0 text-sm leading-relaxed text-[#40373a]/80">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-16 md:px-10 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.85fr_1.15fr] md:items-start md:gap-20">
            <div>
              <SectionLabel>Para quem pode fazer sentido</SectionLabel>
              <h2 className="font-display text-4xl leading-tight text-[#203c3d] md:text-5xl">
                Talvez este seja o seu momento de olhar com um pouco mais de
                calma.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-[#40373a]/75">
                Você não precisa chegar com uma história organizada. Pode estar
                confuso, com raiva, com saudade ou sem saber exatamente o que
                procura.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {audience.map(item => (
                <li
                  key={item}
                  className="flex gap-3 rounded-xl bg-[#f0e7e8]/45 p-4 text-sm leading-relaxed text-[#40373a]/80"
                >
                  <Check className="mt-0.5 shrink-0 text-[#8c3f4f]" size={18} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="investimento"
          className="scroll-mt-6 bg-[#f0e7e8]/55 px-5 py-16 md:px-10 md:py-24"
        >
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-10 md:grid-cols-[1fr_0.75fr] md:items-center">
              <div>
                <SectionLabel>O investimento</SectionLabel>
                <h2 className="font-display text-4xl leading-tight text-[#203c3d] md:text-5xl">
                  R$ 130 para percorrer este tema com mais calma.
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-[#40373a]/80">
                  O valor é o mesmo que cobro em uma sessão de psicoterapia. Não
                  porque este material seja uma sessão — ele não é —, mas porque
                  foi a forma que encontrei de tornar concreto o tamanho da
                  proposta: abrir, com honestidade, como pode ser investigar um
                  tema complexo.
                </p>
                {!CHECKOUT_URL && (
                  <p className="mt-5 rounded-xl border border-[#8c3f4f]/20 bg-white/60 p-4 text-sm leading-relaxed text-[#76686b]">
                    O link do checkout da Eduzz será conectado assim que a URL
                    pública do produto estiver disponível.
                  </p>
                )}
              </div>
              <div className="rounded-3xl bg-[#203c3d] p-7 text-center text-[#fbfaf7] shadow-xl md:p-9">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ead9d1]">
                  Material psicoeducativo
                </span>
                <p className="mt-5 font-display text-6xl text-[#fbfaf7]">
                  R$ 130
                </p>
                <p className="mt-2 text-sm text-[#fbfaf7]/65">
                  pagamento pela Eduzz
                </p>
                <CheckoutButton className="mt-7 w-full" />
                <p className="mt-4 text-xs leading-relaxed text-[#fbfaf7]/50">
                  Leia no seu ritmo, dentro dos limites que fizerem sentido para
                  você.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 md:px-10 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
            <article className="rounded-3xl border border-[#ded1d4] bg-white p-7 shadow-sm md:p-9">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#f0e7e8] text-[#8c3f4f]">
                <LockKeyhole size={21} />
              </div>
              <h2 className="mt-0 font-display text-3xl text-[#203c3d]">
                Este material pode mobilizar coisas difíceis
              </h2>
              <p className="text-base leading-relaxed text-[#40373a]/75">
                Algumas partes podem trazer tristeza, raiva, vergonha ou
                lembranças que você não esperava encontrar. Você não precisa
                tentar resolver tudo sozinho. Se uma pergunta causar
                desorganização, pare e procure apoio.
              </p>
              <p className="mb-0 text-base leading-relaxed text-[#40373a]/75">
                A autorreflexão costuma ser mais proveitosa quando acontece
                junto de um processo de psicoterapia, com espaço para investigar
                contradições, defesas e desejos difíceis de enxergar por conta
                própria.
              </p>
            </article>
            <article className="rounded-3xl border border-[#8c3f4f]/20 bg-[#8c3f4f]/[0.06] p-7 shadow-sm md:p-9">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#8c3f4f] text-white">
                <ShieldAlert size={21} />
              </div>
              <h2 className="mt-0 font-display text-3xl text-[#203c3d]">
                Se existe risco, a prioridade é segurança
              </h2>
              <p className="text-base leading-relaxed text-[#40373a]/75">
                Se existe ameaça, perseguição, violência, controle financeiro,
                isolamento, monitoramento ou medo de retaliação, você não
                precisa compreender toda a relação antes de procurar ajuda.
              </p>
              <p className="mb-0 text-base font-semibold leading-relaxed text-[#8c3f4f]">
                Não use este material para confrontar uma pessoa ameaçadora.
                Procure uma rede de apoio ou um serviço especializado da sua
                região. Em uma emergência, acione o serviço local adequado.
              </p>
            </article>
          </div>
        </section>

        <section className="bg-[#203c3d] px-5 py-20 text-center text-[#fbfaf7] md:px-10 md:py-28">
          <div className="mx-auto max-w-3xl">
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.22em] text-[#ead9d1]">
              Uma última ideia para levar
            </p>
            <h2 className="font-display text-5xl leading-[1.02] text-[#fbfaf7] md:text-7xl">
              Superar não é apagar uma pessoa da memória.
            </h2>
            <p className="mx-auto mt-7 max-w-2xl font-display text-2xl leading-snug text-[#ead9d1] md:text-3xl">
              É elaborar. E elaborar envolve responsabilidade, compreensão e
              autoquestionamento — no seu tempo, sem precisar fazer isso como
              uma condenação.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <CheckoutButton />
              <a
                href="#investimento"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-4 text-sm font-semibold text-white transition hover:border-white/60"
              >
                Rever o investimento <ChevronDown size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#ded1d4] bg-[#fbf8f5] px-5 py-8 md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 text-center text-xs text-[#76686b] md:flex-row md:items-center md:justify-between md:text-left">
          <div>
            <p className="font-semibold text-[#203c3d]">
              Jorge Dias · Psicólogo · CRP 08/31462
            </p>
            <p className="mt-1">
              Material psicoeducativo. Não substitui psicoterapia ou atendimento
              em situações de risco.
            </p>
          </div>
          <div className="flex justify-center gap-5 md:justify-end">
            <Link href="/politica-privacidade" className="hover:text-[#203c3d]">
              Privacidade
            </Link>
            <Link href="/termos-uso" className="hover:text-[#203c3d]">
              Termos
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
