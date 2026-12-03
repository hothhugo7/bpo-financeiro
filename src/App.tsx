import { useEffect, useRef, useState } from "react"
import { Menu } from "lucide-react"
import { HothLogo } from "@/components/hoth-mark"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { WA, WhatsAppButton } from "@/components/site-actions"
import { useRevealOnScroll, useScrollProgress } from "@/hooks/motion"
import { AntesDepois } from "@/sections/antes-depois"
import { ComoFunciona } from "@/sections/como-funciona"
import { Custo } from "@/sections/custo"
import { Diagnostico } from "@/sections/diagnostico"
import { Duvidas } from "@/sections/duvidas"
import { Final } from "@/sections/final"
import { Garantias } from "@/sections/garantias"
import { Hero } from "@/sections/hero"
import { Preco } from "@/sections/preco"
import { Quem } from "@/sections/quem"
import { Realidade } from "@/sections/realidade"
import { Servico } from "@/sections/servico"
import "./site-sections.css"

const navigation = [
  { href: "#realidade", label: "O problema" },
  { href: "#diagnostico", label: "Diagnóstico" },
  { href: "#servico", label: "Serviço" },
  { href: "#quem", label: "Quem cuida" },
  { href: "#preco", label: "Preço" },
]

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pending = useRef<string | null>(null)
  const progressRef = useScrollProgress<HTMLDivElement>()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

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
      window.dispatchEvent(new HashChangeEvent("hashchange"))
    })
  }

  return (
    <header className={"dark site-header" + (scrolled ? " is-scrolled" : "")}>
      <div ref={progressRef} className="site-progress" aria-hidden="true" />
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
                {[...navigation, { href: "#duvidas", label: "Dúvidas" }].map(({ href, label }) => (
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

function MobileCta() {
  return (
    <div className="dark site-mobile-cta">
      <WhatsAppButton href={WA} className="w-full">Conversar no WhatsApp</WhatsAppButton>
    </div>
  )
}

export function App() {
  useRevealOnScroll()

  return (
    <>
      <a href="#conteudo" className="site-skip">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Realidade />
        <Diagnostico />
        <Custo />
        <AntesDepois />
        <Servico />
        <Quem />
        <Garantias />
        <Preco />
        <ComoFunciona />
        <Duvidas />
      </main>
      <Final />
      <MobileCta />
    </>
  )
}

export default App
