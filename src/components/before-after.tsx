import { useEffect, useState } from "react"
import { AlertTriangle, CalendarCheck, CheckCircle2, FileText, HelpCircle, Inbox, MessageSquareWarning, Receipt, TrendingUp } from "lucide-react"
import { prefersReducedMotion, useInView } from "@/hooks/motion"

/* Cada painel tem duas colunas: com a divisória no meio, dá para ler a coluna
   esquerda do "antes" e a direita do "depois" inteiras. Arrastar revela o resto. */

function Antes() {
  return (
    <div className="ba-panel ba-before">
      <div className="ba-col">
        <p className="ba-kicker">Hoje</p>
        <p className="ba-title">Seu financeiro sem ninguém olhando</p>
        <p className="ba-row ba-row-danger"><AlertTriangle size={17} /> Boleto venceu ontem: multa e juros</p>
        <p className="ba-row"><HelpCircle size={17} /> Saldo no fim do mês: ???</p>
      </div>
      <div className="ba-col">
        <p className="ba-row"><Inbox size={17} /> Extrato: 3 semanas sem conferir</p>
        <p className="ba-row"><MessageSquareWarning size={17} /> Contador: "cadê as notas de outubro?"</p>
        <p className="ba-row"><Receipt size={17} /> Notinhas soltas na gaveta</p>
        <span className="ba-sticky ba-sticky-a">pagar luz??</span>
        <span className="ba-sticky ba-sticky-b">lucro = ?</span>
      </div>
    </div>
  )
}

function Depois() {
  return (
    <div className="ba-panel ba-after">
      <div className="ba-col">
        <p className="ba-row ba-row-ok"><CalendarCheck size={17} /> 3 vencimentos da semana na agenda</p>
        <p className="ba-row ba-row-ok"><CheckCircle2 size={17} /> Extrato conferido na segunda-feira</p>
        <p className="ba-row ba-row-ok"><FileText size={17} /> Documentos enviados ao contador</p>
      </div>
      <div className="ba-col">
        <p className="ba-kicker">Com a Hoth</p>
        <p className="ba-title">Seu financeiro em dia, toda semana</p>
        <p className="ba-row ba-row-ok"><TrendingUp size={17} /> Saldo previsto em 30 dias: R$ 12.400</p>
        <p className="ba-row ba-row-ok"><CheckCircle2 size={17} /> Relatório de novembro entregue</p>
      </div>
    </div>
  )
}

export function BeforeAfter() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.5 })
  const [position, setPosition] = useState(82)
  const [touched, setTouched] = useState(false)
  const [animating, setAnimating] = useState(false)

  // Ao aparecer, a divisória desliza até o meio para mostrar que dá para arrastar.
  useEffect(() => {
    if (!inView || touched) return
    const reduced = prefersReducedMotion()
    const start = window.setTimeout(() => {
      setAnimating(!reduced)
      setPosition(50)
    }, reduced ? 0 : 300)
    const stop = window.setTimeout(() => setAnimating(false), reduced ? 0 : 1400)
    return () => {
      window.clearTimeout(start)
      window.clearTimeout(stop)
    }
  }, [inView, touched])

  return (
    <div
      ref={ref}
      className={"ba" + (animating ? " is-animating" : "")}
      style={{ "--pos": position + "%" } as React.CSSProperties}
    >
      <div className="ba-layer" aria-hidden="true"><Depois /></div>
      <div className="ba-layer ba-layer-before" aria-hidden="true"><Antes /></div>
      <input
        className="ba-range"
        type="range"
        min={0}
        max={100}
        step={1}
        value={position}
        onChange={(event) => {
          setTouched(true)
          setAnimating(false)
          setPosition(Number(event.target.value))
        }}
        aria-label="Comparar antes e depois. Para a direita mostra mais do antes; para a esquerda, mais do depois."
        aria-valuetext={position + "% do quadro mostrando o antes"}
      />
      <div className="ba-handle" aria-hidden="true">
        <span className="ba-knob">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </span>
      </div>
      <span className="ba-tag ba-tag-before" aria-hidden="true">Antes</span>
      <span className="ba-tag ba-tag-after" aria-hidden="true">Depois</span>
    </div>
  )
}
