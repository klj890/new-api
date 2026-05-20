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
import { AnimateInView } from '@/components/animate-in-view'

interface CTAProps {
  className?: string
  isAuthenticated?: boolean
}

export function CTA(props: CTAProps) {
  const { t } = useTranslation()

  if (props.isAuthenticated) {
    return null
  }

  return (
    <section className='bg-section-soft relative z-10 px-6 py-24 md:py-28'>
      <AnimateInView
        className='mx-auto max-w-4xl text-center'
        animation='scale-in'
      >
        <h2 className='font-display text-3xl leading-[1.1] font-black tracking-tight text-foreground md:text-5xl lg:text-6xl'>
          {t('Ready to simplify')}
          <br />
          <span className='text-[#2b7fff]'>{t('your AI integration?')}</span>
        </h2>
        <p className='mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg'>
          {t(
            'Deploy your own gateway and start routing requests through your configured upstream services.'
          )}
        </p>
        <div className='mt-10 flex flex-wrap items-center justify-center gap-3'>
          <Button
            className='group rounded-lg bg-[#2b7fff] px-6 py-2.5 text-white hover:bg-[#599dff]'
            render={<Link to='/sign-up' />}
          >
            {t('Get Started')}
            <ArrowRight className='ml-1 size-3.5 transition-transform duration-200 group-hover:translate-x-0.5' />
          </Button>
          <Button
            variant='outline'
            className='rounded-lg border-[#e2e8f0] bg-white px-6 py-2.5 text-foreground hover:bg-[#eef5ff] dark:border-white/10 dark:bg-transparent dark:hover:bg-white/5'
            render={<Link to='/pricing' />}
          >
            {t('View Pricing')}
          </Button>
        </div>
      </AnimateInView>
    </section>
  )
}
