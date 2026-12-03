import { HothLogo } from "@/components/hoth-mark"
import { WA, WhatsAppButton } from "@/components/site-actions"
import { WHATSAPP_DISPLAY } from "@/lib/contact"
import { SOURCES } from "@/lib/stats"

export function Final() {
  return (
    <footer className="dark site-footer">
      <div className="footer-glow" aria-hidden="true" />
      <div className="site-shell">
        <div className="footer-lead">
          <h2 className="sec-title" data-reveal>
            Não dá para controlar a economia. <span>Dá para controlar o seu caixa.</span>
          </h2>
          <div data-reveal style={{ "--d": "100ms" } as React.CSSProperties}>
            <p>
              Me conte em uma mensagem o que você faz e como controla o financeiro hoje. A primeira conversa tem 20
              minutos e é sem compromisso.
            </p>
            <div className="footer-actions">
              <WhatsAppButton href={WA}>Conversar no WhatsApp</WhatsAppButton>
              <a className="site-action site-action-outline" href="#diagnostico">Fazer o diagnóstico</a>
            </div>
          </div>
        </div>

        <div className="footer-sources">
          <h2 className="footer-sources-title">Fontes dos dados citados</h2>
          <ol>
            {Object.values(SOURCES).map((source) => (
              <li key={source.id}>
                <a href={source.url} target="_blank" rel="noopener noreferrer">
                  {source.org}: {source.title}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>{" "}
                <span>({source.date})</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="footer-base">
          <HothLogo />
          <p>Hoth Solutions · BPO financeiro para pequenos negócios · Limeira/SP · WhatsApp {WHATSAPP_DISPLAY}</p>
        </div>
      </div>
    </footer>
  )
}
