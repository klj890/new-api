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
import { Link } from '@tanstack/react-router'
import { ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface DocsBreadcrumbProps {
  categoryTitleKey?: string
  itemTitleKey: string
}

export function DocsBreadcrumb({
  categoryTitleKey,
  itemTitleKey,
}: DocsBreadcrumbProps) {
  const { t } = useTranslation()

  return (
    <nav
      aria-label={t('Breadcrumb')}
      className='mb-6 flex flex-wrap items-center gap-1 text-xs text-muted-foreground'
    >
      <Link
        to='/'
        className='transition-colors hover:text-[#2b7fff]'
      >
        {t('Home')}
      </Link>
      <ChevronRight className='size-3 opacity-50' />
      <Link
        to='/docs'
        className='transition-colors hover:text-[#2b7fff]'
      >
        {t('Docs')}
      </Link>
      {categoryTitleKey ? (
        <>
          <ChevronRight className='size-3 opacity-50' />
          <span>{t(categoryTitleKey)}</span>
        </>
      ) : null}
      <ChevronRight className='size-3 opacity-50' />
      <span className='text-foreground/80'>{t(itemTitleKey)}</span>
    </nav>
  )
}
