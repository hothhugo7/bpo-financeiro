import { useEffect, useRef, useState } from "react"
import { useInView } from "@/hooks/motion"
import { formatNumber } from "@/lib/format"
import { SURVIVAL } from "@/lib/stats"

const TICKS = [0, 25, 50, 75, 100]

function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return [ref, width] as const
}

export function SurvivalChart() {
  const [boxRef, width] = useWidth<HTMLDivElement>()
  const [viewRef, inView] = useInView<HTMLDivElement>({ threshold: 0.4 })
  const [active, setActive] = useState<number | null>(null)

  const compact = width < 480
  const height = compact ? 250 : width < 640 ? 300 : 360
  const margin = { top: 34, right: compact ? 18 : 28, bottom: 34, left: compact ? 38 : 46 }
  const plotW = Math.max(0, width - margin.left - margin.right)
  const plotH = height - margin.top - margin.bottom
  const x = (i: number) => margin.left + (plotW * i) / (SURVIVAL.length - 1)
  const y = (v: number) => margin.top + plotH * (1 - v / 100)

  const points = SURVIVAL.map((d, i) => [x(i), y(d.value)] as const)
  const line = points.map(([px, py], i) => (i ? "L" : "M") + px.toFixed(1) + " " + py.toFixed(1)).join(" ")
  const area = line + ` L${x(SURVIVAL.length - 1).toFixed(1)} ${y(0)} L${x(0).toFixed(1)} ${y(0)} Z`

  function pick(clientX: number, rect: DOMRect) {
    const local = clientX - rect.left - margin.left
    const index = Math.round((local / Math.max(1, plotW)) * (SURVIVAL.length - 1))
    setActive(Math.min(SURVIVAL.length - 1, Math.max(0, index)))
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") return
    event.preventDefault()
    setActive((current) => {
      const last = SURVIVAL.length - 1
      if (event.key === "Home") return 0
      if (event.key === "End") return last
      const base = current ?? (event.key === "ArrowRight" ? -1 : last + 1)
      return Math.min(last, Math.max(0, base + (event.key === "ArrowRight" ? 1 : -1)))
    })
  }

  const activePoint = active === null ? null : SURVIVAL[active]
  const tooltipLeft = active === null ? 0 : x(active)
  const flip = active !== null && tooltipLeft > width * 0.62

  return (
    <div
      ref={(node) => {
        boxRef.current = node
        viewRef.current = node
      }}
      className={"survival-chart" + (inView ? " is-drawn" : "")}
      tabIndex={0}
      role="group"
      aria-label="Gráfico de linha: de 100 empresas abertas em 2017, quantas seguiam abertas a cada ano. Use as setas para percorrer os anos."
      onKeyDown={onKeyDown}
      onBlur={() => setActive(null)}
    >
      {width > 0 && (
        <svg width={width} height={height} aria-hidden="true">
          {TICKS.map((tick) => (
            <g key={tick} className="chart-grid">
              <line x1={margin.left} x2={width - margin.right} y1={y(tick)} y2={y(tick)} />
              <text x={margin.left - 10} y={y(tick)} dy="0.32em" textAnchor="end">{tick}%</text>
            </g>
          ))}
          {SURVIVAL.map((d, i) => (
            <text key={d.year} className="chart-axis" x={x(i)} y={height - 10} textAnchor="middle">
              {d.year}
            </text>
          ))}

          <path className="survival-area" d={area} />
          <path className="survival-line" d={line} pathLength={1} />

          {active !== null && (
            <line className="chart-crosshair" x1={x(active)} x2={x(active)} y1={margin.top - 8} y2={y(0)} />
          )}

          {points.map(([px, py], i) => (
            <circle
              key={SURVIVAL[i].year}
              className={"survival-dot" + (i === active ? " is-active" : "")}
              cx={px}
              cy={py}
              r={i === active ? 6.5 : 4.5}
              style={{ "--i": i } as React.CSSProperties}
            />
          ))}

          <g className="chart-labels">
            <text x={x(0) + 10} y={y(100) - 12} textAnchor="start">100 abertas</text>
            <text x={x(3)} y={y(SURVIVAL[3].value) - 16} textAnchor="middle">
              {formatNumber(SURVIVAL[3].value, 1)}%
            </text>
            {!compact && (
              <text className="chart-note" x={x(3) - 12} y={y(SURVIVAL[3].value) + 26} textAnchor="end">
                mais da metade já fechou
              </text>
            )}
            <text className="chart-end" x={x(5)} y={y(SURVIVAL[5].value) - 16} textAnchor="end">
              {formatNumber(SURVIVAL[5].value, 1)}%
            </text>
          </g>

          <rect
            className="chart-hit"
            x={margin.left - 12}
            y={0}
            width={plotW + 24}
            height={height}
            onPointerMove={(event) => pick(event.clientX, event.currentTarget.getBoundingClientRect())}
            onPointerDown={(event) => pick(event.clientX, event.currentTarget.getBoundingClientRect())}
            onPointerLeave={() => setActive(null)}
          />
        </svg>
      )}

      <div
        className={"chart-tooltip" + (activePoint ? " is-on" : "") + (flip ? " is-flipped" : "")}
        style={{ left: tooltipLeft, top: activePoint ? y(activePoint.value) : 0 }}
        aria-live="polite"
      >
        {activePoint && (
          <>
            <strong>{formatNumber(activePoint.value, 1)}% ainda abertas</strong>
            <span>
              {activePoint.year}
              {activePoint.year > 2017 ? ` · ${formatNumber(100 - activePoint.value, 1)}% fecharam` : " · ano de abertura"}
            </span>
          </>
        )}
      </div>
    </div>
  )
}

export function SurvivalTable() {
  return (
    <details className="chart-table">
      <summary>Ver os números em tabela</summary>
      <table>
        <caption className="sr-only">Empresas empregadoras nascidas em 2017 ainda ativas, por ano</caption>
        <thead>
          <tr>
            <th scope="col">Ano</th>
            <th scope="col">Ainda abertas</th>
            <th scope="col">Fecharam</th>
          </tr>
        </thead>
        <tbody>
          {SURVIVAL.map((d) => (
            <tr key={d.year}>
              <th scope="row">{d.year}</th>
              <td>{formatNumber(d.value, 1)}%</td>
              <td>{formatNumber(100 - d.value, 1)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  )
}
