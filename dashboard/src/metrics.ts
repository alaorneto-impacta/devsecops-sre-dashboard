export function availability(
  success: number,
  total: number
): number {
  if (
    !Number.isFinite(success) ||
    !Number.isFinite(total) ||
    total <= 0 ||
    success < 0 ||
    success > total
  ) {
    throw new Error('Contagem inválida')
  }

  return (success / total) * 100
}

export function budgetRemaining(
  success: number,
  total: number,
  slo: number
): number {
  if (!Number.isFinite(slo) || slo < 0 || slo >= 100) {
    throw new Error('SLO inválido')
  }

  return (1 - (100 - availability(success, total)) /
    (100 - slo)) * 100
}
