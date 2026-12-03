import { describe, expect, it } from "vitest"
import { formatBRL, formatNumber } from "./format"

describe("formatBRL", () => {
  it("formata reais sem centavos, com separador de milhar", () => {
    expect(formatBRL(1560)).toBe("R$ 1.560")
  })

  it("aceita casas decimais quando pedido", () => {
    expect(formatBRL(185.4, 1)).toBe("R$ 185,4")
  })

  it("trata valores inválidos como zero", () => {
    expect(formatBRL(Number.NaN)).toBe("R$ 0")
  })
})

describe("formatNumber", () => {
  it("usa vírgula decimal", () => {
    expect(formatNumber(8.5, 1)).toBe("8,5")
  })

  it("arredonda para inteiro por padrão", () => {
    expect(formatNumber(976.6)).toBe("977")
  })

  it("usa ponto como separador de milhar", () => {
    expect(formatNumber(2466)).toBe("2.466")
  })
})
