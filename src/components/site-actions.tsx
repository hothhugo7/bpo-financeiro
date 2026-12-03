import type { ReactNode } from "react"
import { MessageCircle } from "lucide-react"
import { MSG, whatsappLink } from "@/lib/contact"
import { cn } from "@/lib/utils"

export const WA = whatsappLink(MSG.geral)
export const WA_PLANO = whatsappLink(MSG.plano)

export function WhatsAppButton({
  href, children, variant = "silver", className,
}: {
  href: string
  children: ReactNode
  variant?: "silver" | "default" | "outline" | "positive"
  className?: string
}) {
  return (
    <a className={cn("site-action", "site-action-" + variant, className)} href={href} target="_blank" rel="noopener noreferrer">
      <MessageCircle size={17} strokeWidth={1.7} aria-hidden="true" />
      {children}
      <span className="sr-only"> (abre o WhatsApp)</span>
    </a>
  )
}
