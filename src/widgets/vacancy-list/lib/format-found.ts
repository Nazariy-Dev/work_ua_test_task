const pluralRules = new Intl.PluralRules('uk')

const VACANCY_FORMS: Record<Intl.LDMLPluralRule, string> = {
  zero: 'вакансій',
  one: 'вакансію',
  two: 'вакансії',
  few: 'вакансії',
  many: 'вакансій',
  other: 'вакансії',
}

export function formatFound(total: number) {
  return `Знайдено ${total} ${VACANCY_FORMS[pluralRules.select(total)]}`
}
