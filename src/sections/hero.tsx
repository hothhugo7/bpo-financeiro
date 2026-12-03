import { ArrowDown, FileLock2, KeyRound, Wallet } from "lucide-react"
import { HeroReport } from "@/components/hero-report"
import { WA, WhatsAppButton } from "@/components/site-actions"

const trust = [
  { icon: KeyRound, text: "Nunca peço a senha do seu banco" },
  { icon: FileLock2, text: "Sigilo escrito em contrato" },
  { icon: Wallet, text: "A partir de R$ 300 por mês" },
]

export function Hero() {
  return (
    <section id="topo" className="dark site-hero" aria-labelledby="hero-titulo">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grid-lines" aria-hidden="true" />
      <div className="site-shell hero-layout">
        <div className="hero-copy">
          <p className="hero-service hero-in" style={{ "--d": "0ms" } as React.CSSProperties}>
            BPO financeiro para pequenos negócios
          </p>
          <h1 id="hero-titulo" className="hero-in" style={{ "--d": "90ms" } as React.CSSProperties}>
            Você trabalha o mês inteiro. <span>Sabe quanto sobrou?</span>
          </h1>
          <p className="hero-intro hero-in" style={{ "--d": "200ms" } as React.CSSProperties}>
            Eu assumo a rotina financeira do seu negócio: contas a pagar em dia, extrato conferido toda semana e um
            relatório claro todo mês. Você para de apagar incêndio e volta a decidir com números.
          </p>
          <div className="hero-actions hero-in" style={{ "--d": "300ms" } as React.CSSProperties}>
            <a className="site-action site-action-silver site-action-shine" href="#diagnostico">
              Fazer o diagnóstico grátis
            </a>
            <WhatsAppButton href={WA} variant="outline">Falar no WhatsApp</WhatsAppButton>
          </div>
          <ul className="hero-trust hero-in" style={{ "--d": "420ms" } as React.CSSProperties}>
            {trust.map(({ icon: Icon, text }) => (
              <li key={text}>
                <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <div className="hero-visual">
          <picture className="hero-art" aria-hidden="true">
            <source media="(max-width: 700px)" srcSet={import.meta.env.BASE_URL + "hoth-titanium-mobile.webp"} />
            <img src={import.meta.env.BASE_URL + "hoth-titanium.webp"} alt="" width={1536} height={1024} fetchPriority="high" />
          </picture>
          <HeroReport />
        </div>
      </div>
      <a className="hero-scroll" href="#realidade">
        <span>Veja o que os dados dizem</span>
        <ArrowDown size={16} aria-hidden="true" />
      </a>
    </section>
  )
}
