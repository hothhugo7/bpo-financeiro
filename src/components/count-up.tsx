import { useEffect, useState } from "react"
import { prefersReducedMotion, useInView } from "@/hooks/motion"
import { formatNumber } from "@/lib/format"

/**
 * Número que conta até o valor final quando entra na tela.
 * Leitores de tela ouvem só o valor final (o texto animado fica aria-hidden).
 */
export function CountUp({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  from = 0,
  duration = 1600,
  className,
}: {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  from?: number
  duration?: number
  className?: string
}) {
  const [ref, inView] = useInView<HTMLSpanElement>({ threshold: 0.5 })
  const [current, setCurrent] = useState(from)
  const final = prefix + formatNumber(value, decimals) + suffix

  useEffect(() => {
    if (!inView) return
    const total = prefersReducedMotion() ? 0 : duration
    let frame = 0
    const start = performance.now()
    function tick(now: number) {
      const t = total > 0 ? Math.min(1, (now - start) / total) : 1
      const eased = 1 - Math.pow(1 - t, 4)
      setCurrent(from + (value - from) * eased)
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, value, from, duration])

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{prefix + formatNumber(current, decimals) + suffix}</span>
      <span className="sr-only">{final}</span>
    </span>
  )
}
