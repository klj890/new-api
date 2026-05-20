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
import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils'

interface TocEntry {
  level: 2 | 3
  text: string
  id: string
}

interface DocsTocProps {
  content: string
  className?: string
}

/** Use the same slug rule as DocsMarkdown so anchors line up. */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

function parseToc(content: string): TocEntry[] {
  const lines = content.split('\n')
  const entries: TocEntry[] = []
  let inFence = false
  for (const line of lines) {
    // Skip fenced code blocks so `## not a heading` inside code is ignored
    if (/^```/.test(line.trim())) {
      inFence = !inFence
      continue
    }
    if (inFence) continue
    const h2 = /^##\s+(.+)$/.exec(line)
    const h3 = /^###\s+(.+)$/.exec(line)
    if (h2) {
      const text = h2[1].trim()
      entries.push({ level: 2, text, id: slugify(text) })
    } else if (h3) {
      const text = h3[1].trim()
      entries.push({ level: 3, text, id: slugify(text) })
    }
  }
  return entries
}

export function DocsToc({ content, className }: DocsTocProps) {
  const { t } = useTranslation()
  const entries = useMemo(() => parseToc(content), [content])
  const [activeId, setActiveId] = useState<string>('')

  // IntersectionObserver — highlight the closest heading near viewport top
  useEffect(() => {
    if (entries.length === 0) return
    const elements = entries
      .map((e) => document.getElementById(e.id))
      .filter((el): el is HTMLElement => el !== null)
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (observed) => {
        const visible = observed
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-80px 0px -70% 0px',
        threshold: [0, 1],
      }
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [entries])

  if (entries.length < 2) return null

  return (
    <nav
      aria-label={t('On this page')}
      className={cn(
        'hidden xl:block xl:sticky xl:top-24 xl:self-start xl:max-h-[calc(100vh-7rem)] xl:overflow-y-auto',
        className
      )}
    >
      <p className='text-muted-foreground/70 mb-3 text-xs font-semibold uppercase tracking-wider'>
        {t('On this page')}
      </p>
      <ul className='space-y-1 border-l border-border/60'>
        {entries.map((entry) => {
          const isActive = entry.id === activeId
          return (
            <li key={`${entry.level}-${entry.id}`}>
              <a
                href={`#${entry.id}`}
                className={cn(
                  '-ml-px block border-l py-1 text-sm transition-colors',
                  entry.level === 2 ? 'pl-3' : 'pl-6 text-[13px]',
                  isActive
                    ? 'border-l-[#2b7fff] text-[#2b7fff] font-medium dark:text-[#93c5fd]'
                    : 'border-l-transparent text-muted-foreground hover:text-foreground'
                )}
              >
                {entry.text}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
