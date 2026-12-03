import { useId, useState } from "react"
import { PLAN_PRICE, timeCost } from "@/lib/calculator"
import { formatBRL, formatNumber } from "@/lib/format"

function Slider({
  label, value, min, max, step, display, onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  display: string
  onChange: (value: number) => void
}) {
  const id = useId()
  return (
    <div className="calc-field">
      <div className="calc-field-head">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>{display}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(event) => onChange(Number(event.target.value))}
        style={{ "--fill": (value - min) / (max - min) } as React.CSSProperties}
      />
    </div>
  )
}

export function Custo() {
  const [hours, setHours] = useState(6)
  const [hourValue, setHourValue] = useState(60)
  const { hoursPerMonth, costPerMonth, planMultiple } = timeCost(hours, hourValue)
  const days = Math.round(hoursPerMonth / 8)
  const scale = Math.max(costPerMonth, PLAN_PRICE)
  const worthIt = planMultiple >= 1

  return (
    <section className="dark sec sec-calc" aria-labelledby="custo-titulo">
      <div className="site-shell calc-layout">
        <header className="sec-head" data-reveal>
          <p className="eyebrow">A conta que quase ninguém faz</p>
          <h2 id="custo-titulo" className="sec-title">Quanto o financeiro custa do seu tempo?</h2>
          <p className="sec-lead">
            Cada hora conferindo extrato e caçando boleto é uma hora a menos atendendo, vendendo ou descansando. Coloque
            os seus números.
          </p>
        </header>

        <div className="calc-card" data-reveal style={{ "--d": "100ms" } as React.CSSProperties}>
          <div className="calc-inputs">
            <Slider
              label="Horas por semana com contas, extrato e papelada"
              value={hours}
              min={1}
              max={20}
              step={1}
              display={hours + (hours === 1 ? " hora" : " horas")}
              onChange={setHours}
            />
            <Slider
              label="Quanto vale uma hora sua atendendo ou vendendo"
              value={hourValue}
              min={20}
              max={300}
              step={10}
              display={formatBRL(hourValue)}
              onChange={setHourValue}
            />
          </div>

          <div className="calc-result" aria-live="polite">
            <p className="calc-big">
              {formatBRL(costPerMonth)} <span>por mês</span>
            </p>
            <p className="calc-text">
              São <strong>{hoursPerMonth} horas</strong> do seu mês
              {days >= 1 && <> (cerca de {days} {days === 1 ? "dia inteiro" : "dias inteiros"} de trabalho)</>} gastas com o
              financeiro.
            </p>

            <div className="calc-bars" aria-hidden="true">
              <div className="calc-bar-row">
                <span>Seu tempo no financeiro</span>
                <div className="calc-bar-track">
                  <span className="calc-bar calc-bar-cost" style={{ "--w": costPerMonth / scale } as React.CSSProperties} />
                </div>
                <strong>{formatBRL(costPerMonth)}</strong>
              </div>
              <div className="calc-bar-row">
                <span>Plano Essencial</span>
                <div className="calc-bar-track">
                  <span className="calc-bar calc-bar-plan" style={{ "--w": PLAN_PRICE / scale } as React.CSSProperties} />
                </div>
                <strong>{formatBRL(PLAN_PRICE)}</strong>
              </div>
            </div>

            <p className="calc-verdict">
              {worthIt ? (
                <>O seu tempo vale <strong>{formatNumber(planMultiple, 1)}×</strong> o preço do plano.</>
              ) : (
                <>Mesmo quando o tempo vale menos que o plano, o ganho maior é outro: parar de pagar juros e decidir com números.</>
              )}
            </p>
          </div>
          <p className="calc-note">
            Estimativa feita com os seus números. Você continua aprovando os pagamentos, mas a parte operacional sai das suas mãos.
          </p>
        </div>
      </div>
    </section>
  )
}
