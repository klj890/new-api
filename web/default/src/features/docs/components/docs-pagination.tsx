/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { useMemo } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { DOCS_MANIFEST, type DocItem } from '../manifest'

interface DocsPaginationProps {
  currentSlug: string
}

interface FlatDoc {
  slug: string
  titleKey: string
  externalUrl?: string
}

export function DocsPagination({ currentSlug }: DocsPaginationProps) {
  const { t } = useTranslation()

  const { prev, next } = useMemo(() => {
    const flat: FlatDoc[] = DOCS_MANIFEST.flatMap((cat) =>
      cat.items
        // External entries shouldn't appear in prev/next chain
        .filter((d): d is DocItem & { content: string } => !d.externalUrl)
        .map((d) => ({ slug: d.slug, titleKey: d.titleKey }))
    )
    const idx = flat.findIndex((d) => d.slug === currentSlug)
    return {
      prev: idx > 0 ? flat[idx - 1] : null,
      next: idx >= 0 && idx < flat.length - 1 ? flat[idx + 1] : null,
    }
  }, [currentSlug])

  if (!prev && !next) return null

  return (
    <nav
      aria-label={t('Pagination')}
      className='mt-16 grid grid-cols-1 gap-3 border-t border-border/40 pt-8 sm:grid-cols-2'
    >
      {prev ? (
        <Link
          to='/docs/$slug'
          params={{ slug: prev.slug }}
          className='group flex flex-col rounded-lg border border-border bg-card px-5 py-4 transition-colors hover:border-[#2b7fff] hover:bg-[#eef5ff]/40 dark:hover:bg-[rgba(43,127,255,0.06)]'
        >
          <span className='text-muted-foreground flex items-center gap-1 text-xs'>
            <ArrowLeft className='size-3.5 transition-transform group-hover:-translate-x-0.5' />
            {t('Previous')}
          </span>
          <span className='mt-1 text-sm font-semibold text-foreground'>
            {t(prev.titleKey)}
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link
          to='/docs/$slug'
          params={{ slug: next.slug }}
          className='group flex flex-col items-end rounded-lg border border-border bg-card px-5 py-4 transition-colors hover:border-[#2b7fff] hover:bg-[#eef5ff]/40 dark:hover:bg-[rgba(43,127,255,0.06)] sm:items-end'
        >
          <span className='text-muted-foreground flex items-center gap-1 text-xs'>
            {t('Next')}
            <ArrowRight className='size-3.5 transition-transform group-hover:translate-x-0.5' />
          </span>
          <span className='mt-1 text-sm font-semibold text-foreground'>
            {t(next.titleKey)}
          </span>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  )
}
