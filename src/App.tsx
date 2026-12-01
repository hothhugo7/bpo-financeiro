import { useRef, useState } from "react"
import { BellRing, Menu, TrendingUp } from "lucide-react"
import { HothLogo } from "@/components/hoth-mark"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { WA, WhatsAppButton } from "@/components/site-actions"
import { Final, SiteSections } from "@/SiteSections"

const navigation = [
  { href: "#servico", label: "O que eu faço" },
  { href: "#quem", label: "Quem cuida" },
  { href: "#preco", label: "Preço" },
  { href: "#duvidas", label: "Dúvidas" },
]

function Header() {
  const [open, setOpen] = useState(false)
  const pending = useRef<string | null>(null)

  function selectSection(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
    event.preventDefault()
    pending.current = href
    setOpen(false)
  }

  function focusSection(event: Event) {
    const href = pending.current
    if (!href) return

    event.preventDefault()
    pending.current = null
    requestAnimationFrame(() => {
      const section = document.querySelector<HTMLElement>(href)
      if (!section) return
      const heading = section.querySelector<HTMLElement>("h2") ?? section
      heading.tabIndex = -1
      heading.focus({ preventScroll: true })
      section.scrollIntoView()
      history.replaceState(null, "", href)
    })
  }

  return (
    <header className="dark site-header">
      <div className="site-header-inner">
        <a href="#topo" aria-label="Hoth Solutions, voltar ao início" className="site-home">
          <HothLogo />
        </a>
        <nav aria-label="Seções" className="site-desktop-nav">
          {navigation.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="site-header-actions">
          <WhatsAppButton href={WA} className="site-nav-cta">Falar no WhatsApp</WhatsAppButton>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-lg" className="site-menu-trigger" aria-label="Abrir menu">
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="dark site-menu" onCloseAutoFocus={focusSection}>
              <SheetHeader>
                <SheetTitle className="text-foreground">Menu</SheetTitle>
              </SheetHeader>
              <nav aria-label="Seções" className="site-menu-links">
                {navigation.map(({ href, label }) => (
                  <a key={href} href={href} onClick={(event) => selectSection(event, href)}>{label}</a>
                ))}
              </nav>
              <div className="site-menu-contact">
                <WhatsAppButton href={WA} className="w-full">Falar no WhatsApp</WhatsAppButton>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

const totals = [
  { label: "Entrou", amount: "R$ 48.200" },
  { label: "Saiu", amount: "R$ 41.750" },
  { label: "Sobrou", amount: "R$ 6.450", positive: true },
]

const expenses = [
  { name: "Fornecedores", share: 38, color: "#22384e" },
  { name: "Folha e pró-labore", share: 27, color: "#526f8d" },
  { name: "Aluguel", share: 12, color: "#7893af" },
  { name: "Outros", share: 23, color: "#a9bbce" },
]

const expenseSegments = expenses.map(({ share, color }, index) => {
  const start = expenses.slice(0, index).reduce((sum, item) => sum + item.share, 0)
  return [color, start + "%", start + share + "%"].join(" ")
}).join(", ")

function SampleReport() {
  return (
    <figure className="hero-report">
      <div className="report-sheet light">
        <div className="report-heading">
          <p className="report-studio">Estúdio de exemplo</p>
          <span className="report-sample">Dados fictícios</span>
          <p className="report-title">Resumo de novembro</p>
        </div>
        <dl className="report-totals tabular">
          {totals.map(({ label, amount, positive }) => (
            <div key={label}>
              <dt>{label}{positive && <TrendingUp size={13} aria-hidden="true" />}</dt>
              <dd className={positive ? "report-positive" : undefined}>{amount}</dd>
            </div>
          ))}
        </dl>
        <div className="report-expenses">
          <p className="report-subtitle">Para onde foi o dinheiro</p>
          <div className="report-chart">
            <div className="report-donut" style={{ backgroundImage: "conic-gradient(" + expenseSegments + ")" }} aria-hidden="true" />
            <ul className="report-expense-list">
              {expenses.map(({ name, share, color }) => (
                <li key={name}>
                  <span className="report-expense-key" style={{ backgroundColor: color }} aria-hidden="true" />
                  <span>{name}</span>
                  <span className="report-share tabular">{share}%</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="report-alerts">
          <div className="report-bell"><BellRing size={16} strokeWidth={1.65} aria-hidden="true" /></div>
          <div>
            <p className="report-subtitle">Atenção esta semana</p>
            <ul>
              <li>2 boletos vencem na sexta: R$ 3.180</li>
              <li>3 clientes com pagamento atrasado há mais de 30 dias</li>
            </ul>
          </div>
        </div>
      </div>
      <figcaption>Exemplo do relatório que você recebe todo mês.</figcaption>
    </figure>
  )
}

function Hero() {
  return (
    <section id="topo" className="dark site-hero" aria-labelledby="hero-titulo">
      <div className="site-shell hero-layout">
        <div className="hero-copy">
          <p className="hero-service">BPO financeiro para pequenos negócios</p>
          <h1 id="hero-titulo">
            O financeiro do seu negócio em dia,{" "}
            <span>sem você abrir <span className="hero-title-close">uma planilha.</span></span>
          </h1>
          <p className="hero-intro">
            Eu cuido das contas a pagar, confiro o extrato toda semana e te entrego um relatório simples todo mês:
            quanto entrou, quanto saiu e quanto sobrou. Para pequenos negócios de Limeira e região, ou à distância.
          </p>
          <div className="hero-actions">
            <WhatsAppButton href={WA}>Conversar no WhatsApp</WhatsAppButton>
            <a className="site-action site-action-outline" href="#preco">Ver o que está incluído</a>
          </div>
          <p className="hero-details">Primeira conversa de 20 minutos, sem compromisso.</p>
        </div>
        <div className="hero-visual">
          <picture className="hero-art" aria-hidden="true">
            <source media="(max-width: 700px)" srcSet={import.meta.env.BASE_URL + "hoth-titanium-mobile.webp"} />
            <img src={import.meta.env.BASE_URL + "hoth-titanium.webp"} alt="" width={1536} height={1024} fetchPriority="high" />
          </picture>
          <SampleReport />
        </div>
      </div>
    </section>
  )
}

function MobileCta() {
  return (
    <div className="dark site-mobile-cta">
      <WhatsAppButton href={WA} className="w-full">Conversar no WhatsApp</WhatsAppButton>
    </div>
  )
}

export function App() {
  return (
    <>
      <a href="#conteudo" className="site-skip">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <SiteSections />
      </main>
      <Final />
      <MobileCta />
    </>
  )
}

export default App
