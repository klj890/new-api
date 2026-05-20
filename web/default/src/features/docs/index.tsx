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
import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { PublicLayout } from '@/components/layout/components/public-layout'
import { DocsBreadcrumb } from './components/docs-breadcrumb'
import { DocsMarkdown } from './components/docs-markdown'
import { DocsMeta } from './components/docs-meta'
import { DocsPagination } from './components/docs-pagination'
import { DocsSidebar } from './components/docs-sidebar'
import { DocsToc } from './components/docs-toc'
import { DOCS_MANIFEST, type DocItem } from './manifest'

interface DocsPageProps {
  doc: DocItem
}

export function DocsPage({ doc }: DocsPageProps) {
  const { t } = useTranslation()

  const categoryTitleKey = useMemo(() => {
    for (const cat of DOCS_MANIFEST) {
      if (cat.items.some((i) => i.slug === doc.slug)) return cat.titleKey
    }
    return ''
  }, [doc.slug])

  // Scroll to top on doc switch so users don't land mid-page
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0 })
    }
  }, [doc.slug])

  const content = doc.content ?? ''

  return (
    <PublicLayout>
      <div className='mx-auto w-full max-w-[1440px] px-6 pt-20 pb-16 lg:pt-24'>
        <div className='grid grid-cols-1 gap-8 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,720px)_220px] xl:gap-12 xl:justify-start'>
          {/* Left: navigation */}
          <DocsSidebar activeSlug={doc.slug} />

          {/* Center: content */}
          <article className='min-w-0 max-w-3xl'>
            <DocsBreadcrumb
              categoryTitleKey={categoryTitleKey}
              itemTitleKey={doc.titleKey}
            />

            <header className='mb-7'>
              <h1 className='font-display text-[28px] font-bold leading-tight tracking-tight text-foreground md:text-[32px]'>
                {t(doc.titleKey)}
              </h1>
              <DocsMeta content={content} />
            </header>

            <DocsMarkdown>{content}</DocsMarkdown>

            <DocsPagination currentSlug={doc.slug} />
          </article>

          {/* Right: TOC (xl+ only) */}
          <DocsToc content={content} />
        </div>
      </div>
    </PublicLayout>
  )
}
