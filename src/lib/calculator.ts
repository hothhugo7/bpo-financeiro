export const PLAN_PRICE = 300

const WEEKS_PER_MONTH = 52 / 12

function nonNegative(value: number) {
  return Number.isFinite(value) && value > 0 ? value : 0
}

/** Quanto o tempo gasto com o financeiro vale por mês, comparado ao preço do plano. */
export function timeCost(hoursPerWeek: number, hourValue: number) {
  const hoursPerMonth = Math.round(nonNegative(hoursPerWeek) * WEEKS_PER_MONTH)
  const costPerMonth = hoursPerMonth * nonNegative(hourValue)
  return { hoursPerMonth, costPerMonth, planMultiple: costPerMonth / PLAN_PRICE }
}
