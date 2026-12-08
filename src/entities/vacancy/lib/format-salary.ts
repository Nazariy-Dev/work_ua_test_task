import type { Salary } from '../model/types'

const amount = new Intl.NumberFormat('uk-UA')

export function formatSalary(salary: Salary | null): string | null {
  const from = salary?.from
  const to = salary?.to
  if (from !== undefined && to !== undefined)
    return `${amount.format(from)} – ${amount.format(to)} грн`
  if (from !== undefined) return `від ${amount.format(from)} грн`
  if (to !== undefined) return `до ${amount.format(to)} грн`
  return null
}
