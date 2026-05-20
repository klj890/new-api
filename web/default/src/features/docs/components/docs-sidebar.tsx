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
import { useMemo, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ChevronRight, ExternalLink } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils'
import { DOCS_MANIFEST } from '../manifest'

interface DocsSidebarProps {
  activeSlug?: string
  className?: string
}

export function DocsSidebar({ activeSlug, className }: DocsSidebarProps) {
  const { t } = useTranslation()

  // Find which category the active slug lives in so that group stays expanded
  const activeCategoryKey = useMemo(() => {
    for (const cat of DOCS_MANIFEST) {
      if (cat.items.some((i) => i.slug === activeSlug)) return cat.titleKey
    }
    return ''
  }, [activeSlug])

  // Categories collapsed by default except the one holding the active doc
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      DOCS_MANIFEST.map((c) => [c.titleKey, c.titleKey !== activeCategoryKey])
    )
  )

  const toggle = (key: string) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <nav
      aria-label={t('Docs')}
      className={cn(
        'lg:sticky lg:top-20 lg:self-start lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto lg:pr-2',
        className
      )}
    >
      <ul className='space-y-1'>
        {DOCS_MANIFEST.map((category) => {
          const isCollapsed = collapsed[category.titleKey] ?? false
          return (
            <li key={category.titleKey}>
              {/* Category header — clickable to collapse/expand */}
              <button
                type='button'
                onClick={() => toggle(category.titleKey)}
                aria-expanded={!isCollapsed}
                className='group flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-[13px] font-semibold text-foreground transition-colors hover:bg-muted/60'
              >
                <span>{t(category.titleKey)}</span>
                <ChevronRight
                  className={cn(
                    'size-3.5 text-muted-foreground/70 transition-transform',
                    !isCollapsed && 'rotate-90'
                  )}
                />
              </button>

              {/* Items */}
              <ul
                className={cn(
                  'mt-1 space-y-0.5 overflow-hidden border-l border-border/60 pl-2 transition-all',
                  isCollapsed ? 'max-h-0 opacity-0' : 'max-h-[40rem] opacity-100'
                )}
              >
                {category.items.map((item) => {
                  const isActive = item.slug === activeSlug

                  if (item.externalUrl) {
                    return (
                      <li key={item.slug}>
                        <a
                          href={item.externalUrl}
                          target='_blank'
                          rel='noopener noreferrer'
                          className='group/item -ml-px flex items-center justify-between gap-2 border-l-2 border-transparent py-1.5 pl-3 pr-2 text-sm text-muted-foreground transition-colors hover:border-[#2b7fff]/40 hover:text-[#2b7fff] dark:hover:text-[#93c5fd]'
                        >
                          <span>{t(item.titleKey)}</span>
                          <ExternalLink className='size-3.5 opacity-60' />
                        </a>
                      </li>
                    )
                  }

                  return (
                    <li key={item.slug}>
                      <Link
                        to='/docs/$slug'
                        params={{ slug: item.slug }}
                        className={cn(
                          '-ml-px flex items-center gap-2 border-l-2 py-1.5 pl-3 pr-2 text-sm transition-colors',
                          isActive
                            ? 'border-[#2b7fff] bg-[#eef5ff]/60 font-medium text-[#2b7fff] dark:bg-[rgba(43,127,255,0.10)] dark:text-[#93c5fd]'
                            : 'border-transparent text-muted-foreground hover:border-[#2b7fff]/30 hover:text-foreground'
                        )}
                      >
                        {t(item.titleKey)}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
