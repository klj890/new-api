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
import { useQuery } from '@tanstack/react-query'
import { Boxes, Mail, Shield, Zap } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useSystemConfig } from '@/hooks/use-system-config'
import { Markdown } from '@/components/ui/markdown'
import { Skeleton } from '@/components/ui/skeleton'
import { PublicLayout } from '@/components/layout'
import { getAboutContent } from './api'

function isValidUrl(value: string) {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

function isLikelyHtml(value: string) {
  return /<\/?[a-z][\s\S]*>/i.test(value)
}

function EmptyAboutState() {
  const { t } = useTranslation()
  const { systemName } = useSystemConfig()
  const currentYear = new Date().getFullYear()
  const displayName = systemName || 'Rise Router'

  const highlights = [
    {
      icon: Boxes,
      title: t('Unified Gateway'),
      desc: t(
        'Aggregate 40+ AI providers including DeepSeek, Qwen, Doubao, Kimi and OpenAI / Claude / Gemini behind a single OpenAI-compatible API.'
      ),
    },
    {
      icon: Shield,
      title: t('Enterprise-grade Control'),
      desc: t(
        'Per-team tokens, model groups, IP allowlists, quota & rate limits, and full audit logs for every request.'
      ),
    },
    {
      icon: Zap,
      title: t('Self-Sovereign'),
      desc: t(
        'Self-host in minutes. Full code transparency, on-premise data, no third-party dependency.'
      ),
    },
  ]

  return (
    <div className='mx-auto max-w-3xl px-6 py-16'>
      <header className='mb-10 text-center'>
        <h1 className='font-display text-4xl font-bold tracking-tight md:text-5xl'>
          {displayName}
        </h1>
        <p className='text-muted-foreground mt-4 text-base leading-relaxed md:text-lg'>
          {t(
            'A unified AI API gateway built for enterprises — one key, every model, full control.'
          )}
        </p>
      </header>

      <div className='grid gap-4 sm:grid-cols-3'>
        {highlights.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.title}
              className='border-border bg-card rounded-[10px] border p-5'
            >
              <div className='bg-accent text-accent-foreground mb-3 flex size-9 items-center justify-center rounded-md'>
                <Icon className='size-5' />
              </div>
              <h3 className='text-foreground text-sm font-semibold'>
                {item.title}
              </h3>
              <p className='text-muted-foreground mt-1.5 text-xs leading-relaxed'>
                {item.desc}
              </p>
            </div>
          )
        })}
      </div>

      <footer className='border-border/40 mt-10 flex flex-col items-center justify-between gap-2 border-t pt-6 text-xs sm:flex-row'>
        <span className='text-muted-foreground'>
          © {currentYear} {displayName}
        </span>
        <span className='text-muted-foreground inline-flex items-center gap-1.5'>
          <Mail className='size-3.5' />
          {t(
            'Contact your administrator to customize this page (HTML / Markdown / URL supported).'
          )}
        </span>
      </footer>
    </div>
  )
}

export function About() {
  const { t } = useTranslation()
  const { data, isLoading } = useQuery({
    queryKey: ['about-content'],
    queryFn: getAboutContent,
  })

  const rawContent = data?.data?.trim() ?? ''
  const hasContent = rawContent.length > 0
  const isUrl = hasContent && isValidUrl(rawContent)
  const isHtml = hasContent && !isUrl && isLikelyHtml(rawContent)

  if (isLoading) {
    return (
      <PublicLayout>
        <div className='mx-auto flex max-w-4xl flex-col gap-4 py-12'>
          <Skeleton className='h-8 w-[45%]' />
          <Skeleton className='h-4 w-full' />
          <Skeleton className='h-4 w-[90%]' />
          <Skeleton className='h-4 w-[80%]' />
        </div>
      </PublicLayout>
    )
  }

  if (!hasContent) {
    return (
      <PublicLayout>
        <EmptyAboutState />
      </PublicLayout>
    )
  }

  if (isUrl) {
    return (
      <PublicLayout showMainContainer={false}>
        <iframe
          src={rawContent}
          className='h-[calc(100vh-3.5rem)] w-full border-0'
          title={t('About')}
        />
      </PublicLayout>
    )
  }

  return (
    <PublicLayout>
      <div className='mx-auto max-w-6xl px-4 py-8'>
        {isHtml ? (
          <div
            className='prose prose-neutral dark:prose-invert max-w-none'
            dangerouslySetInnerHTML={{ __html: rawContent }}
          />
        ) : (
          <Markdown className='prose-neutral dark:prose-invert max-w-none'>
            {rawContent}
          </Markdown>
        )}
      </div>
    </PublicLayout>
  )
}
