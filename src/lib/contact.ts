export const WHATSAPP_NUMBER = "5519989484081"
export const WHATSAPP_DISPLAY = "(19) 98948-4081"

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  const text = message?.trim()
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}

export const MSG = {
  geral: "Olá, Hugo! Vi o site da Hoth Solutions e quero entender como funciona a organização financeira.",
  plano: "Olá, Hugo! Quero saber mais sobre o Plano Essencial de R$ 300 por mês.",
} as const
