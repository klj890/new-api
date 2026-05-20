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
import { type SVGProps } from 'react'
import { cn } from '@/lib/utils'

export function Logo({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      id='rise-router-logo'
      viewBox='0 0 24 24'
      xmlns='http://www.w3.org/2000/svg'
      height='24'
      width='24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
      className={cn('size-6', className)}
      {...props}
    >
      <title>Rise Router</title>
      {/* Three rise lines fanning up from a root router node */}
      <path d='M12 18 L4 7 M12 18 L12 3.5 M12 18 L20 7' />
      {/* Root node */}
      <circle cx='12' cy='18.5' r='2.2' fill='currentColor' stroke='none' />
      {/* Three endpoints */}
      <circle cx='4' cy='7' r='1.8' fill='currentColor' stroke='none' />
      <circle cx='12' cy='3.5' r='1.8' fill='currentColor' stroke='none' />
      <circle cx='20' cy='7' r='1.8' fill='currentColor' stroke='none' />
    </svg>
  )
}
