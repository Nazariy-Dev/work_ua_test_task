import type { Metadata } from 'next'

import { loadVacancy } from '../api/load-vacancy'
import { BackLink } from './BackLink'
import { VacancyDetailsPrefetch } from './VacancyDetailsPrefetch'

type VacancyDetailsPageProps = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: VacancyDetailsPageProps): Promise<Metadata> {
  const vacancy = await loadVacancy((await params).id)
  return { title: vacancy.title, description: `${vacancy.title} — ${vacancy.company.name}` }
}

export async function VacancyDetailsPage({ params }: VacancyDetailsPageProps) {
  const { id } = await params

  return (
    <main className="mx-auto flex w-full max-w-320 flex-col gap-4 px-4 py-6 md:gap-6 md:p-10">
      <BackLink />
      <VacancyDetailsPrefetch rawId={id} />
    </main>
  )
}
