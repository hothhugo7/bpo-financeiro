import { BellRing, CalendarClock, FileSpreadsheet, FolderCheck, ScanSearch } from "lucide-react"

const servicos = [
  {
    icon: CalendarClock,
    titulo: "Contas a pagar em dia",
    texto: "Agenda de vencimentos, aviso antes de vencer e conferência de cada pagamento com o comprovante.",
    chip: "Fim dos juros por esquecimento",
  },
  {
    icon: ScanSearch,
    titulo: "Extrato conferido toda semana",
    texto: "Cada entrada e saída classificada. Se algo não bate, você fica sabendo na mesma semana, não no fim do ano.",
    chip: "Nada passa despercebido",
  },
  {
    icon: FileSpreadsheet,
    titulo: "Relatório mensal em português claro",
    texto: "Quanto entrou, quanto saiu, quanto sobrou e para onde foi o dinheiro, comparado com o mês anterior.",
    chip: "Lucro de verdade, não achismo",
  },
  {
    icon: BellRing,
    titulo: "Alertas antes do problema",
    texto: "Caixa ficando apertado, cliente atrasando, gasto fora do normal: aviso com tempo de você agir.",
    chip: "Decisão com antecedência",
  },
]

const ritmo = [
  {
    quando: "Toda semana",
    itens: ["Extrato conferido e classificado", "Vencimentos da semana revisados", "Divergências avisadas na hora"],
  },
  {
    quando: "Antes de cada vencimento",
    itens: ["Aviso com o valor e a data", "Você aprova, o pagamento sai em dia", "Comprovante conferido"],
  },
  {
    quando: "Todo mês",
    itens: ["Relatório de entradas, saídas e sobra", "Conversa de 20 minutos para explicar", "Documentos organizados para o contador"],
  },
]

export function Servico() {
  return (
    <section id="servico" className="sec sec-ice" aria-labelledby="servico-titulo">
      <div className="site-shell">
        <header className="sec-head" data-reveal>
          <p className="eyebrow">O serviço</p>
          <h2 id="servico-titulo" className="sec-title">Seu financeiro rodando toda semana, sem depender de você</h2>
          <p className="sec-lead">
            BPO financeiro é terceirizar a rotina financeira: eu faço o trabalho operacional e você fica com as decisões.
          </p>
        </header>

        <ul className="service-grid">
          {servicos.map(({ icon: Icon, titulo, texto, chip }, index) => (
            <li className="service-card" key={titulo} data-reveal style={{ "--d": index * 70 + "ms" } as React.CSSProperties}>
              <span className="service-icon"><Icon size={24} strokeWidth={1.6} aria-hidden="true" /></span>
              <h3 className="sec-subtitle">{titulo}</h3>
              <p>{texto}</p>
              <span className="service-chip">{chip}</span>
            </li>
          ))}
        </ul>

        <div className="rhythm" data-reveal>
          <h3 className="rhythm-title">Sua rotina com a Hoth</h3>
          <ol className="rhythm-list">
            {ritmo.map(({ quando, itens }) => (
              <li key={quando}>
                <span className="rhythm-dot" aria-hidden="true" />
                <p className="rhythm-when">{quando}</p>
                <ul>
                  {itens.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        <p className="service-note" data-reveal>
          <FolderCheck size={20} strokeWidth={1.6} aria-hidden="true" />
          Não faço contabilidade nem cuido de impostos: trabalho junto com o seu contador e envio para ele os documentos
          organizados todo mês.
        </p>
      </div>
    </section>
  )
}
