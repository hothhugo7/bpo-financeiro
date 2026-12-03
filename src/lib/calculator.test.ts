import { describe, expect, it } from "vitest"
import { PLAN_PRICE, timeCost } from "./calculator"

describe("timeCost", () => {
  it("converte horas semanais em horas por mês (52 semanas / 12 meses)", () => {
    expect(timeCost(6, 60).hoursPerMonth).toBe(26)
  })

  it("calcula o valor do tempo no mês", () => {
    expect(timeCost(6, 60).costPerMonth).toBe(1560)
  })

  it("compara com o preço do plano", () => {
    expect(PLAN_PRICE).toBe(300)
    expect(timeCost(6, 60).planMultiple).toBeCloseTo(5.2, 5)
  })

  it("trata entradas negativas ou inválidas como zero", () => {
    expect(timeCost(-4, 60)).toEqual({ hoursPerMonth: 0, costPerMonth: 0, planMultiple: 0 })
    expect(timeCost(5, Number.NaN)).toEqual({ hoursPerMonth: 22, costPerMonth: 0, planMultiple: 0 })
  })
})
