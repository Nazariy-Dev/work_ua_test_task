'use client'

import clsx from 'clsx'
import Image from 'next/image'
import { useState } from 'react'

const LOGO_COLORS = [
  'bg-logo-1',
  'bg-logo-2',
  'bg-logo-3',
  'bg-logo-4',
  'bg-logo-5',
  'bg-logo-6',
] as const

const VARIANTS = {
  card: 'size-12 rounded-md text-h3 md:size-14 md:text-h2',
  details: 'size-14 rounded-lg text-2xl md:size-18 md:text-h1',
}

type CompanyLogoProps = {
  name: string
  logo: string | null
  variant: keyof typeof VARIANTS
  dimmed?: boolean
}

function colorFor(name: string) {
  const hash = [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0)
  return LOGO_COLORS[hash % LOGO_COLORS.length]
}

export function CompanyLogo({ name, logo, variant, dimmed }: CompanyLogoProps) {
  const [failed, setFailed] = useState(false)
  const showImage = logo && !failed

  return (
    <div
      className={clsx(
        'relative flex shrink-0 items-center justify-center overflow-hidden font-semibold text-white',
        VARIANTS[variant],
        showImage ? 'bg-page' : colorFor(name),
        dimmed && 'opacity-50',
      )}
    >
      {showImage ? (
        // Logos are arbitrary remote SVGs of any aspect ratio, so they skip the optimizer.
        <Image
          src={logo}
          alt={name}
          fill
          unoptimized
          className="object-contain"
          onError={() => setFailed(true)}
        />
      ) : (
        <span aria-hidden>{name.trim().charAt(0).toUpperCase()}</span>
      )}
    </div>
  )
}
