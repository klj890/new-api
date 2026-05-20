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
import { Clock } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface DocsMetaProps {
  content: string
}

/**
 * Estimate reading time from raw markdown.
 * - CJK characters count as 1.5 weight (denser per visual unit)
 * - Reading speed assumption: ~400 CJK char/min or ~250 latin word/min
 */
function estimateMinutes(content: string): number {
  if (!content) return 1
  const cjkCount = (content.match(/[一-鿿]/g) || []).length
  const nonCjk = content.replace(/[一-鿿]/g, '')
  const latinWords = nonCjk.split(/\s+/).filter(Boolean).length
  const weighted = cjkCount + latinWords * 1.5
  return Math.max(1, Math.round(weighted / 400))
}

export function DocsMeta({ content }: DocsMetaProps) {
  const { t } = useTranslation()
  const minutes = estimateMinutes(content)

  return (
    <div className='mt-3 flex items-center gap-3 border-t border-border/40 pt-3 text-xs text-muted-foreground'>
      <span className='inline-flex items-center gap-1.5'>
        <Clock className='size-3.5' />
        {t('{{minutes}} min read', { minutes })}
      </span>
    </div>
  )
}
