import { ArrowRight } from "lucide-react"
import { BeforeAfter } from "@/components/before-after"

const pares = [
  ["Boleto vencido descoberto tarde, com multa e juros", "Vencimentos na agenda, com aviso antes de vencer"],
  ["Extrato que ninguém confere", "Extrato conferido e classificado toda semana"],
  ["Fim do mês sem saber se deu lucro", "Relatório claro: quanto entrou, saiu e sobrou"],
  ["Conta pessoal e da empresa misturadas", "Gastos da empresa separados e identificados"],
  ["Papelada perdida quando o contador pede", "Documentos organizados e enviados todo mês"],
  ["Decisão no feeling", "Decisão com números na mão"],
] as const

export function AntesDepois() {
  return (
    <section className="sec sec-light ba-section" aria-labelledby="ba-titulo">
      <div className="site-shell">
        <header className="sec-head sec-head-center" data-reveal>
          <p className="eyebrow eyebrow-positive">Do caos à clareza</p>
          <h2 id="ba-titulo" className="sec-title">O que muda quando alguém cuida do seu financeiro</h2>
          <p className="sec-lead">Arraste a divisória para comparar. Exemplo ilustrativo, com dados fictícios.</p>
        </header>

        <div data-reveal style={{ "--d": "80ms" } as React.CSSProperties}>
          <BeforeAfter />
        </div>

        <ul className="pairs" aria-label="Antes e depois, item por item">
          {pares.map(([antes, depois], index) => (
            <li key={antes} data-reveal style={{ "--d": index * 60 + "ms" } as React.CSSProperties}>
              <span className="pair-before"><span className="sr-only">Antes: </span>{antes}</span>
              <ArrowRight className="pair-arrow" size={18} aria-hidden="true" />
              <span className="pair-after"><span className="sr-only">Depois: </span>{depois}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
