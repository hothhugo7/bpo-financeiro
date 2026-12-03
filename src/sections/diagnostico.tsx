import { useState } from "react"
import { Check, RotateCcw } from "lucide-react"
import { WhatsAppButton } from "@/components/site-actions"
import { whatsappLink } from "@/lib/contact"
import { PAINS, buildDiagnosisMessage, diagnose } from "@/lib/diagnosis"

export function Diagnostico() {
  const [selected, setSelected] = useState<ReadonlySet<number>>(new Set())
  const result = diagnose(selected.size)
  const chosen = PAINS.filter((_, index) => selected.has(index))
  const href = whatsappLink(buildDiagnosisMessage(chosen, PAINS.length))

  function toggle(index: number) {
    setSelected((current) => {
      const next = new Set(current)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  return (
    <section id="diagnostico" className="sec sec-light diag" aria-labelledby="diag-titulo">
      <div className="site-shell">
        <header className="sec-head" data-reveal>
          <p className="eyebrow">Diagnóstico em 30 segundos</p>
          <h2 id="diag-titulo" className="sec-title">Quantas destas acontecem no seu negócio?</h2>
          <p className="sec-lead">Toque nas frases que descrevem a sua rotina. Ninguém vê suas respostas além de você.</p>
        </header>

        <div className="diag-layout">
          <ul className="diag-list" data-reveal>
            {PAINS.map((pain, index) => {
              const on = selected.has(index)
              return (
                <li key={pain}>
                  <button type="button" className="diag-item" aria-pressed={on} onClick={() => toggle(index)}>
                    <span className="diag-check" aria-hidden="true">
                      <Check size={15} strokeWidth={3} />
                    </span>
                    <span>{pain}</span>
                  </button>
                </li>
              )
            })}
          </ul>

          <aside className={"dark diag-panel diag-" + result.level} data-reveal style={{ "--d": "120ms" } as React.CSSProperties} aria-label="Resultado do diagnóstico">
            <div className="diag-score">
              <span className="diag-count">{result.count}</span>
              <span className="diag-total">de {PAINS.length}</span>
            </div>
            <div
              className="diag-meter"
              role="meter"
              aria-label="Sintomas marcados"
              aria-valuemin={0}
              aria-valuemax={PAINS.length}
              aria-valuenow={result.count}
            >
              <span style={{ "--w": result.ratio } as React.CSSProperties} />
            </div>
            <div aria-live="polite">
              <p className="diag-title">{result.title}</p>
              <p className="diag-text">{result.text}</p>
            </div>
            <WhatsAppButton href={href} className="diag-cta">
              {result.count > 0 ? "Enviar meu diagnóstico no WhatsApp" : "Conversar no WhatsApp"}
            </WhatsAppButton>
            <p className="diag-hint">
              {result.count > 0
                ? "A mensagem já vai com o que você marcou. Você revisa antes de enviar."
                : "Primeira conversa de 20 minutos, sem compromisso."}
            </p>
            {result.count > 0 && (
              <button type="button" className="diag-reset" onClick={() => setSelected(new Set())}>
                <RotateCcw size={14} aria-hidden="true" /> Limpar respostas
              </button>
            )}
          </aside>
        </div>
      </div>
    </section>
  )
}
