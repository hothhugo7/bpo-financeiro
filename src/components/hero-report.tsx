import { useRef } from "react"
import { AlertTriangle, BellRing, CheckCircle2, TrendingUp } from "lucide-react"
import { CountUp } from "@/components/count-up"
import { prefersReducedMotion } from "@/hooks/motion"

const totals = [
  { label: "Entrou", value: 48200 },
  { label: "Saiu", value: 41750 },
  { label: "Sobrou", value: 6450, positive: true },
]

const expenses = [
  { name: "Fornecedores", share: 38, color: "#1f3a56" },
  { name: "Folha e pró-labore", share: 27, color: "#3f7cc0" },
  { name: "Aluguel", share: 12, color: "#2b9a8a" },
  { name: "Outros", share: 23, color: "#c98f2e" },
]

const RADIUS = 15.9155 // circunferência = 100
const GAP = 1.2

const starts = expenses.map((_, index) => expenses.slice(0, index).reduce((sum, item) => sum + item.share, 0))

function Donut() {
  return (
    <svg className="report-donut" viewBox="0 0 42 42" aria-hidden="true">
      <circle className="report-donut-track" cx="21" cy="21" r={RADIUS} />
      {expenses.map(({ name, share, color }, index) => {
        const dash = Math.max(0, share - GAP)
        return (
          <circle
            key={name}
            className="report-donut-segment"
            cx="21"
            cy="21"
            r={RADIUS}
            stroke={color}
            strokeDasharray={`${dash} ${100 - dash}`}
            strokeDashoffset={25 - starts[index]}
            style={{ "--i": index, "--dash": dash } as React.CSSProperties}
          />
        )
      })}
    </svg>
  )
}

export function HeroReport() {
  const ref = useRef<HTMLDivElement>(null)

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || prefersReducedMotion()) return
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    node.style.setProperty("--ry", (px * 7).toFixed(2) + "deg")
    node.style.setProperty("--rx", (-py * 6).toFixed(2) + "deg")
  }

  function reset() {
    ref.current?.style.setProperty("--ry", "0deg")
    ref.current?.style.setProperty("--rx", "0deg")
  }

  return (
    <figure className="hero-report">
      <div ref={ref} className="hero-report-stage" onPointerMove={onPointerMove} onPointerLeave={reset}>
        <div className="report-sheet">
          <div className="report-heading">
            <p className="report-studio">Estúdio de exemplo</p>
            <span className="report-sample">Dados fictícios</span>
            <p className="report-title">Resumo de novembro</p>
          </div>
          <dl className="report-totals">
            {totals.map(({ label, value, positive }) => (
              <div key={label}>
                <dt>
                  {label}
                  {positive && <TrendingUp size={13} aria-hidden="true" />}
                </dt>
                <dd className={positive ? "report-positive" : undefined}>
                  <CountUp value={value} prefix="R$ " duration={1800} />
                </dd>
              </div>
            ))}
          </dl>
          <div className="report-expenses">
            <p className="report-subtitle">Para onde foi o dinheiro</p>
            <div className="report-chart">
              <Donut />
              <ul className="report-expense-list">
                {expenses.map(({ name, share, color }) => (
                  <li key={name}>
                    <span className="report-expense-key" style={{ backgroundColor: color }} aria-hidden="true" />
                    <span>{name}</span>
                    <span className="report-share">{share}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="report-alerts">
            <div className="report-bell">
              <BellRing size={16} strokeWidth={1.7} aria-hidden="true" />
            </div>
            <div>
              <p className="report-subtitle">Atenção esta semana</p>
              <ul>
                <li>2 boletos vencem na sexta: R$ 3.180</li>
                <li>3 clientes com pagamento atrasado há mais de 30 dias</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="hero-toast hero-toast-a" aria-hidden="true">
          <CheckCircle2 size={18} strokeWidth={2} />
          <div>
            <strong>Extrato conferido</strong>
            <span>64 lançamentos classificados</span>
          </div>
        </div>
        <div className="hero-toast hero-toast-b" aria-hidden="true">
          <AlertTriangle size={18} strokeWidth={2} />
          <div>
            <strong>Caixa aperta em 12 dias</strong>
            <span>Aviso com tempo de agir</span>
          </div>
        </div>
      </div>
      <figcaption>Exemplo do relatório e dos avisos que você recebe. Dados fictícios.</figcaption>
    </figure>
  )
}
