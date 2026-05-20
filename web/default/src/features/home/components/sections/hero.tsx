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
import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { HeroTerminalDemo } from '../hero-terminal-demo'
import { MagicRingsBg } from '../magic-rings-bg'

interface HeroProps {
  className?: string
  isAuthenticated?: boolean
}

export function Hero(props: HeroProps) {
  const { t } = useTranslation()

  return (
    <section className='relative z-10 flex flex-col items-center overflow-hidden bg-[#0f172a] px-6 pt-28 pb-20 text-slate-100 md:pt-36 md:pb-28'>
      {/* WebGL/CSS magic rings background */}
      <MagicRingsBg />
      {/* 72px blue grid — theriseunion signature */}
      <div
        aria-hidden
        className='dark-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black_30%,transparent_100%)]'
      />

      <div className='flex max-w-4xl flex-col items-center text-center'>
        <h1
          className='hero-fade-up font-display text-4xl font-black leading-[1.08] tracking-[-0.03em] md:text-6xl lg:text-[4.5rem]'
          style={{ animationDelay: '100ms' }}
        >
          <span className='text-gradient-hero'>
            {t('Unified API Gateway for')}
          </span>
          <br />
          <span className='text-gradient-hero'>
            {t('All Your AI Models')}
          </span>
        </h1>
        <p
          className='hero-fade-up mt-6 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg'
          style={{ animationDelay: '200ms' }}
        >
          {t('Power AI applications, manage digital assets, connect the Future')}
        </p>
        <div
          className='hero-fade-up mt-10 flex flex-wrap items-center justify-center gap-3'
          style={{ animationDelay: '350ms' }}
        >
          {props.isAuthenticated ? (
            <Button
              className='group rounded-lg bg-white px-6 py-2.5 text-[#0a1228] hover:bg-white/90'
              render={<Link to='/dashboard' />}
            >
              {t('Go to Dashboard')}
              <ArrowRight className='ml-1 size-3.5 transition-transform duration-200 group-hover:translate-x-0.5' />
            </Button>
          ) : (
            <>
              <Button
                className='group rounded-lg bg-white px-6 py-2.5 text-[#0a1228] hover:bg-white/90'
                render={<Link to='/sign-up' />}
              >
                {t('Get Started')}
                <ArrowRight className='ml-1 size-3.5 transition-transform duration-200 group-hover:translate-x-0.5' />
              </Button>
              <Button
                variant='outline'
                className='rounded-lg border-white/15 bg-transparent px-6 py-2.5 text-slate-200 hover:border-white/30 hover:bg-white/5'
                render={<Link to='/pricing' />}
              >
                {t('View Pricing')}
              </Button>
            </>
          )}
        </div>
      </div>

      <div
        className='hero-fade-up mt-16 w-full max-w-6xl'
        style={{ animationDelay: '500ms' }}
      >
        <HeroTerminalDemo />
      </div>
    </section>
  )
}
