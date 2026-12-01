import { cn } from "@/lib/utils"

export function HothLogo({ className }: { className?: string }) {
  return (
    <img
      className={cn("site-brand", className)}
      src={import.meta.env.BASE_URL + "hoth-logo-horizontal.png"}
      alt="Hoth Solutions"
      width={693}
      height={200}
      decoding="async"
    />
  )
}
