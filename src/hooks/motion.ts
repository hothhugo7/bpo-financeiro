import { useEffect, useRef, useState } from "react"

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

/**
 * Revela ao rolar todo elemento com [data-reveal].
 * A classe html.reveal-on só entra quando o script roda, então sem JS tudo fica visível.
 */
export function useRevealOnScroll() {
  useEffect(() => {
    const root = document.documentElement
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"))
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.setAttribute("data-shown", ""))
      return
    }

    root.classList.add("reveal-on")
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute("data-shown", "")
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    )

    // Já visíveis no carregamento (ou acima, por âncora direta) aparecem na hora.
    for (const item of items) {
      if (item.getBoundingClientRect().top < window.innerHeight) item.setAttribute("data-shown", "")
      else observer.observe(item)
    }

    // Âncora para o meio da página: revela tudo que ficou para trás.
    function revealPassed() {
      for (const item of items) {
        if (!item.hasAttribute("data-shown") && item.getBoundingClientRect().top < window.innerHeight) {
          item.setAttribute("data-shown", "")
          observer.unobserve(item)
        }
      }
    }
    window.addEventListener("hashchange", revealPassed)

    return () => {
      observer.disconnect()
      window.removeEventListener("hashchange", revealPassed)
      root.classList.remove("reveal-on")
    }
  }, [])
}

/** true quando o elemento entra na tela (uma vez). */
export function useInView<T extends Element>(options: IntersectionObserverInit = { threshold: 0.35 }) {
  const ref = useRef<T>(null)
  // Sem IntersectionObserver (navegador muito antigo), mostra tudo de cara.
  const [inView, setInView] = useState(() => typeof window !== "undefined" && !("IntersectionObserver" in window))
  const { threshold, rootMargin } = options

  useEffect(() => {
    const node = ref.current
    if (!node || !("IntersectionObserver" in window)) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold, rootMargin },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return [ref, inView] as const
}

/** Barra de progresso de leitura: escreve --progress (0..1) no elemento. */
export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    let frame = 0
    function update() {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0
      ref.current?.style.setProperty("--progress", String(progress))
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])
  return ref
}
