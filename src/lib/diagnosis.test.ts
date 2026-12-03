import { describe, expect, it } from "vitest"
import { PAINS, buildDiagnosisMessage, diagnose } from "./diagnosis"

describe("PAINS", () => {
  it("tem 8 sintomas distintos", () => {
    expect(PAINS).toHaveLength(8)
    expect(new Set(PAINS).size).toBe(8)
  })
})

describe("diagnose", () => {
  it("sem nada marcado, pede para marcar", () => {
    expect(diagnose(0).level).toBe("vazio")
  })

  it("1 ou 2 sintomas é sinal amarelo", () => {
    expect(diagnose(1).level).toBe("amarelo")
    expect(diagnose(2).level).toBe("amarelo")
  })

  it("3 a 5 sintomas pede atenção", () => {
    expect(diagnose(3).level).toBe("atencao")
    expect(diagnose(5).level).toBe("atencao")
  })

  it("6 ou mais sintomas é alerta vermelho", () => {
    expect(diagnose(6).level).toBe("vermelho")
    expect(diagnose(8).level).toBe("vermelho")
  })

  it("limita contagens fora do intervalo", () => {
    expect(diagnose(-3).level).toBe("vazio")
    expect(diagnose(40).level).toBe("vermelho")
    expect(diagnose(Number.NaN).level).toBe("vazio")
  })

  it("devolve a fração preenchida do medidor entre 0 e 1", () => {
    expect(diagnose(0).ratio).toBe(0)
    expect(diagnose(4).ratio).toBe(0.5)
    expect(diagnose(99).ratio).toBe(1)
  })

  it("todo nível tem título e texto", () => {
    for (const count of [0, 1, 3, 6]) {
      const result = diagnose(count)
      expect(result.title.length).toBeGreaterThan(0)
      expect(result.text.length).toBeGreaterThan(0)
    }
  })
})

describe("buildDiagnosisMessage", () => {
  it("lista os sintomas marcados e a contagem", () => {
    const message = buildDiagnosisMessage([PAINS[0], PAINS[2]], 8)
    expect(message).toContain("marquei 2 de 8")
    expect(message).toContain("- " + PAINS[0])
    expect(message).toContain("- " + PAINS[2])
  })

  it("concorda 'situações' com o total, mesmo com um sintoma", () => {
    expect(buildDiagnosisMessage([PAINS[1]], 8)).toContain("marquei 1 de 8 situações")
  })

  it("sem sintomas, manda uma mensagem genérica", () => {
    const message = buildDiagnosisMessage([], 8)
    expect(message).not.toContain("marquei")
    expect(message).toContain("Hugo")
  })
})
