import {
  createLoader,
  createParser,
  createSerializer,
  parseAsString,
  type inferParserType,
} from 'nuqs/server'

const parseAsIntFrom = (min: number) =>
  createParser({
    parse: (value) => {
      const number = Number(value)
      return Number.isInteger(number) && number >= min ? number : null
    },
    serialize: String,
  })

// The API accepts only `remote=1`; absence means "any".
const parseAsFlag = createParser<boolean>({
  parse: (value) => (value === '1' ? true : null),
  serialize: () => '1',
})

export const vacancyListParams = {
  q: parseAsString.withDefault(''),
  city: parseAsIntFrom(1),
  salaryFrom: parseAsIntFrom(0),
  remote: parseAsFlag.withDefault(false),
  page: parseAsIntFrom(1).withDefault(1),
}

export type VacancyListParams = inferParserType<typeof vacancyListParams>

export const loadVacancyListParams = createLoader(vacancyListParams)
export const serializeVacancyListParams = createSerializer(vacancyListParams)
