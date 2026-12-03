const formatters = new Map<number, Intl.NumberFormat>()

function formatter(decimals: number) {
  let current = formatters.get(decimals)
  if (!current) {
    current = new Intl.NumberFormat("pt-BR", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
    formatters.set(decimals, current)
  }
  return current
}

/** Número no padrão brasileiro: 2.466 · 8,5 */
export function formatNumber(value: number, decimals = 0): string {
  return formatter(decimals).format(Number.isFinite(value) ? value : 0)
}

/** Valor em reais com espaço comum depois do símbolo: R$ 1.560 */
export function formatBRL(value: number, decimals = 0): string {
  return "R$ " + formatNumber(value, decimals)
}
