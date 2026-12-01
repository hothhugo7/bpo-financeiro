import { describe, expect, it } from "vitest"
import { WHATSAPP_NUMBER, whatsappLink } from "./contact"

describe("whatsappLink", () => {
  it("usa o número com DDI 55 e DDD 19, só dígitos", () => {
    expect(WHATSAPP_NUMBER).toBe("5519989484081")
  })

  it("monta o link wa.me com a mensagem codificada", () => {
    const url = whatsappLink("Olá, Hugo! Quero saber do plano de R$ 300.")
    expect(url).toBe(
      "https://wa.me/5519989484081?text=Ol%C3%A1%2C%20Hugo!%20Quero%20saber%20do%20plano%20de%20R%24%20300."
    )
  })

  it("sem mensagem, abre só a conversa", () => {
    expect(whatsappLink()).toBe("https://wa.me/5519989484081")
  })

  it("ignora mensagem só com espaços", () => {
    expect(whatsappLink("   ")).toBe("https://wa.me/5519989484081")
  })
})
