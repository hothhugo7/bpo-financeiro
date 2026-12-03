import { useInView } from "@/hooks/motion"
import { CONTROL_METHODS } from "@/lib/stats"

const MAX = Math.max(...CONTROL_METHODS.map((item) => item.value))

export function ControlBars() {
  const [ref, inView] = useInView<HTMLUListElement>({ threshold: 0.3 })
  return (
    <ul ref={ref} className={"control-bars" + (inView ? " is-drawn" : "")} aria-label="Formas de controle financeiro dos pequenos negócios">
      {CONTROL_METHODS.map((item, index) => (
        <li key={item.label} className={item.risk ? "is-risk" : undefined} style={{ "--i": index } as React.CSSProperties}>
          <span className="control-label">
            {item.label}
            {item.risk && <span className="sr-only"> (destacado: controle frágil)</span>}
          </span>
          <span className="control-track" aria-hidden="true">
            <span className="control-bar" style={{ "--w": item.value / MAX } as React.CSSProperties} />
          </span>
          <span className="control-value">{item.value}%</span>
        </li>
      ))}
    </ul>
  )
}
