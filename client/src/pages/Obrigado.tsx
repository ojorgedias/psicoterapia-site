import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Calendar, Clock, MessageCircle, Zap, HelpCircle, ArrowLeft, ShieldCheck, Video, Wallet, ChevronDown } from "lucide-react";

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}

// ==============================================================================
// CONFIGURAÇÃO — EDITE APENAS ESTE BLOCO
// ==============================================================================
const WHATSAPP_NUMBER = "5541985155583";

// Espelho da agenda do Google (Apps Script, termina em /exec)
const URL_DISPONIBILIDADE = "https://script.google.com/macros/s/AKfycbwnU-ae8_f0GG3WLpwkYqccb8Xz9W_srCZUCvksYfP26X_3jrofgSNr0xCJbtLbz6vx/exec";

// Agenda de reserva: só é usada se o script estiver fora do ar
const HORARIOS = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"];
const AGENDA: Record<number, string[]> = { 1: HORARIOS, 2: HORARIOS, 3: HORARIOS, 4: HORARIOS, 5: HORARIOS };
const DIAS_A_FRENTE = 14;

// ATENÇÃO: troque o trecho depois da barra pelo rótulo real do Google Ads
const CONVERSION_SEND_TO = "AW-18119858794/atendimento_whatsapp";

// Textos por tipo de atendimento (/obrigado?tipo=casal ou ?tipo=individual)
const SERVICOS = {
  individual: {
    selo: "Sessão individual: R$ 130",
    agendar: (data: string, hora: string) => `Olá Jorge, gostaria de agendar uma sessão de psicoterapia individual no dia ${data} às ${hora}.`,
    imediato: "Olá Jorge! Gostaria de um atendimento individual imediato. Podemos conversar agora?",
    duvidas: "Olá Jorge! Tenho dúvidas sobre a terapia individual e gostaria de conversar antes de agendar.",
    horarios: "Olá Jorge! Gostaria de verificar os horários para uma sessão individual.",
  },
  casal: {
    selo: "Sessão de casal: R$ 180",
    agendar: (data: string, hora: string) => `Olá Jorge, gostaríamos de agendar uma sessão de terapia de casal no dia ${data} às ${hora}.`,
    imediato: "Olá Jorge! Gostaríamos de um atendimento de casal imediato. Podemos conversar agora?",
    duvidas: "Olá Jorge! Tenho dúvidas sobre a terapia de casal e gostaria de conversar antes de agendar.",
    horarios: "Olá Jorge! Gostaria de verificar os horários para uma sessão de casal.",
  },
};

// ==============================================================================
// A PARTIR DAQUI NÃO É PRECISO EDITAR
// ==============================================================================
type Dia = { data: Date; horarios: string[] };

const waLink = (mensagem: string) =>
  `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(mensagem)}`;

const formatarDataExtenso = (d: Date) => {
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm} (${new Intl.DateTimeFormat("pt-BR", { weekday: "long" }).format(d)})`;
};

const formatarDiaCurto = (d: Date) =>
  new Intl.DateTimeFormat("pt-BR", { weekday: "short", day: "2-digit", month: "short" }).format(d);

const gerarDiasDaReserva = () => {
  const lista: Dia[] = [];
  const hoje = new Date();
  for (let i = 0; i < DIAS_A_FRENTE; i++) {
    const data = new Date(hoje);
    data.setDate(hoje.getDate() + i);
    const brutos = AGENDA[data.getDay()] ?? [];
    const horarios = i === 0 ? brutos.filter((h) => parseInt(h, 10) > hoje.getHours() + 1) : brutos;
    if (horarios.length > 0) lista.push({ data, horarios });
  }
  return lista.slice(0, 8);
};

const mapearDiasDaApi = (dias: { data: string; horarios: string[] }[]) =>
  dias.map((d) => {
    const [ano, mes, dia] = d.data.split("-").map(Number);
    return { data: new Date(ano, mes - 1, dia), horarios: d.horarios };
  });

const cartao = "rounded-2xl shadow-sm mt-5";
const entrada = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
});

export default function Obrigado() {
  const tipo = new URLSearchParams(window.location.search).get("tipo") === "casal" ? "casal" : "individual";
  const servico = SERVICOS[tipo];

  const [diaSelecionado, setDiaSelecionado] = useState(0);
  const [horaSelecionada, setHoraSelecionada] = useState<string | null>(null);
  const [diasDisponiveis, setDiasDisponiveis] = useState<Dia[]>([]);
  const [carregando, setCarregando] = useState(true);
  const agendaRef = useRef<HTMLElement | null>(null);
  const rolagemFeita = useRef(false);

  const registrarWhatsApp = (botao: string) => {
    ((window as any).dataLayer ||= []).push({ event: "whatsapp_click", service: tipo, botao });
  };

  useEffect(() => {
    const tituloAnterior = document.title;
    document.title = "Agende sua sessão | Jorge Dias — Psicoterapia Clínica";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);

    // Conversão: gtag quando disponível, senão dataLayer (nunca os dois)
    if (typeof window.gtag === "function") {
      window.gtag("event", "conversion", { send_to: CONVERSION_SEND_TO });
    } else {
      ((window as any).dataLayer ||= []).push({ event: "obrigado_page_view", service: tipo });
    }

    return () => {
      meta.remove();
      document.title = tituloAnterior;
    };
  }, []);

  useEffect(() => {
    let ativo = true;
    (async () => {
      try {
        const resposta = await fetch(URL_DISPONIBILIDADE);
        if (!resposta.ok) throw new Error("resposta inválida");
        const dados = await resposta.json();
        if (ativo) setDiasDisponiveis(mapearDiasDaApi(dados.dias ?? []));
      } catch {
        if (ativo) setDiasDisponiveis(gerarDiasDaReserva());
      } finally {
        if (ativo) setCarregando(false);
      }
    })();
    return () => { ativo = false; };
  }, []);

  // Auto-rolagem no celular até a agenda, uma vez por visita
  useEffect(() => {
    if (carregando || rolagemFeita.current) return;
    rolagemFeita.current = true;
    const atraso = window.setTimeout(() => {
      const secao = agendaRef.current;
      if (window.innerWidth >= 768 || !secao) return;
      const topo = secao.getBoundingClientRect().top + window.scrollY;
      const suave = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
      window.scrollTo({ top: Math.max(0, topo - window.innerHeight * 0.15), behavior: suave });
    }, 450);
    return () => window.clearTimeout(atraso);
  }, [carregando]);

  const diaAtual = diasDisponiveis[diaSelecionado];
  const mensagemFinal = diaAtual && horaSelecionada ? servico.agendar(formatarDataExtenso(diaAtual.data), horaSelecionada) : null;

  return (
    <div className="min-h-screen bg-background selection:bg-accent/30 selection:text-primary">
      <header className="py-4 border-b border-border/40 bg-background/95 backdrop-blur-md">
        <div className="container flex items-center justify-between">
          <Link href="/" className="logo">Jorge Dias</Link>
          <Link href="/" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-foreground/60 hover:text-primary">
            <ArrowLeft size={14} />
            Voltar ao início
          </Link>
        </div>
      </header>

      <main className="container py-6 md:py-10 max-w-3xl">
        <motion.div {...entrada(0)} className="flex flex-col items-center gap-2">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-bold shadow-md">
              <Video size={18} strokeWidth={2.5} className="text-accent" />
              Online · Google Meet
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-zinc-50 text-primary px-4 py-2 text-sm font-bold shadow-md">
              <Wallet size={18} strokeWidth={2.5} />
              {servico.selo}
            </span>
          </div>
          {tipo === "casal" && (
            <p className="max-w-md text-center text-sm text-foreground/70 mb-0">
              Na primeira sessão, converso 20 minutos com cada um e 10 minutos com os três juntos.
            </p>
          )}
          <ChevronDown size={16} className="text-foreground/30 animate-bounce" />
        </motion.div>

        <motion.section ref={agendaRef} {...entrada(0.1)} className={`${cartao} bg-white border border-border/50 p-4 md:p-8`}>
          <div className="flex items-center gap-2.5 mb-1">
            <span className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Calendar size={18} />
            </span>
            <h2 className="font-display text-lg md:text-2xl font-semibold text-primary">Escolher dia e horário</h2>
          </div>
          <p className="text-xs md:text-sm text-foreground/60 mb-4">Toque no dia e no horário — a mensagem chega pronta no meu WhatsApp.</p>

          {carregando ? (
            <p className="text-center py-5 text-foreground/70 text-sm">Carregando horários disponíveis…</p>
          ) : diasDisponiveis.length === 0 ? (
            <div className="text-center py-5">
              <p className="text-foreground/70 text-sm mb-4">Minha agenda está sendo atualizada neste momento. Fale comigo pelo WhatsApp e encontramos um horário juntos.</p>
              <a href={waLink(servico.horarios)} onClick={() => registrarWhatsApp("sem_agenda")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-primary text-primary-foreground py-3 px-6 rounded-md font-semibold text-xs uppercase tracking-wider">
                <MessageCircle size={16} />
                Falar no WhatsApp
              </a>
            </div>
          ) : (
            <>
              <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1">
                {diasDisponiveis.map((dia, index) => (
                  <button key={index} onClick={() => { setDiaSelecionado(index); setHoraSelecionada(null); }} className={`shrink-0 py-2 px-3 md:px-4 rounded-lg border text-xs md:text-sm font-semibold ${index === diaSelecionado ? "bg-primary text-primary-foreground border-primary shadow-md" : "bg-white text-foreground/70 border-border/50"}`}>
                    {formatarDiaCurto(dia.data)}
                  </button>
                ))}
              </div>

              {diaAtual && (
                <div className="mt-3">
                  <div className="flex items-center gap-1.5 text-[11px] md:text-xs font-semibold uppercase tracking-widest text-foreground/50 mb-2.5">
                    <Clock size={12} />
                    Horários para {formatarDataExtenso(diaAtual.data)}
                  </div>
                  <div className="grid grid-cols-4 md:grid-cols-6 gap-1.5 sm:gap-2">
                    {diaAtual.horarios.map((hora) => (
                      <button key={hora} onClick={() => setHoraSelecionada(hora)} className={`py-2 rounded-lg border text-xs md:text-sm font-semibold ${horaSelecionada === hora ? "bg-accent text-white border-accent shadow-md" : "bg-white text-foreground/80 border-border/50"}`}>
                        {hora}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <a
                href={mensagemFinal ? waLink(mensagemFinal) : undefined}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => (mensagemFinal ? registrarWhatsApp("agenda") : e.preventDefault())}
                className={`mt-5 w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-md font-semibold text-xs md:text-sm uppercase tracking-wider ${mensagemFinal ? "bg-primary text-primary-foreground shadow-lg" : "bg-foreground/10 text-foreground/40 cursor-not-allowed"}`}
              >
                <MessageCircle size={16} />
                Confirmar agendamento no WhatsApp
              </a>
            </>
          )}
        </motion.section>

        <motion.section {...entrada(0.15)} className={`${cartao} bg-primary/10 border border-primary/20 p-5 md:p-6 text-center`}>
          <span className="inline-flex items-center gap-1.5 bg-green-700 text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full mb-2">
            <Zap size={11} />
            Online agora
          </span>
          <h2 className="font-display text-base md:text-xl font-semibold text-primary leading-tight">Atendimento imediato</h2>
          <p className="text-xs md:text-sm text-foreground/70 mt-1">Precisa falar agora? Me chame no WhatsApp.</p>
          <a href={waLink(servico.imediato)} onClick={() => registrarWhatsApp("imediato")} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-primary text-primary-foreground py-3 px-8 rounded-lg font-semibold text-xs md:text-sm uppercase tracking-wider shadow-md">
            <MessageCircle size={16} />
            Chamar agora
          </a>
        </motion.section>

        <motion.section {...entrada(0.2)} className={`${cartao} bg-white border border-border/50 p-4 md:p-8`}>
          <div className="flex items-center gap-2.5 mb-2">
            <span className="w-9 h-9 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0">
              <HelpCircle size={18} />
            </span>
            <h2 className="font-display text-lg md:text-2xl font-semibold text-primary">Tenho dúvidas sobre o processo</h2>
          </div>
          <p className="text-xs md:text-sm text-foreground/70 mb-4">Ainda avaliando se é o momento certo? Me chame para conversar.</p>
          <a href={waLink(servico.duvidas)} onClick={() => registrarWhatsApp("duvidas")} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-primary text-primary py-3 px-6 rounded-md font-semibold text-xs md:text-sm uppercase tracking-wider">
            <MessageCircle size={16} />
            Conversar e tirar dúvidas
          </a>
        </motion.section>

        <div className="flex items-start justify-center gap-2 text-center mt-8">
          <ShieldCheck size={16} className="text-accent shrink-0 mt-0.5" />
          <p className="text-[11px] text-foreground/50 leading-relaxed max-w-md mb-0">
            Toda conversa é sigilosa. Seus dados e o que você compartilhar são tratados com o mesmo cuidado do atendimento clínico.
          </p>
        </div>
      </main>

      <footer className="py-8 border-t border-border/40">
        <p className="container text-center text-[10px] uppercase tracking-widest text-muted-foreground mb-0">
          &copy; {new Date().getFullYear()} Jorge Dias — Psicoterapia Clínica.
        </p>
      </footer>
    </div>
  );
}
