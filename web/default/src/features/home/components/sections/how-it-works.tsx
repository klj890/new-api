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
import { Settings, Zap, BarChart3 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { AnimateInView } from '@/components/animate-in-view'

export function HowItWorks() {
  const { t } = useTranslation()

  const steps = [
    {
      num: '1',
      title: t('Configure'),
      desc: t(
        'Add your API keys, set up channels and configure access permissions'
      ),
      icon: <Settings className='size-6' strokeWidth={1.5} />,
    },
    {
      num: '2',
      title: t('Connect'),
      desc: t(
        'Connect through OpenAI, Claude, Gemini, and other compatible API routes'
      ),
      icon: <Zap className='size-6' strokeWidth={1.5} />,
    },
    {
      num: '3',
      title: t('Monitor'),
      desc: t('Track usage, costs and performance with real-time analytics'),
      icon: <BarChart3 className='size-6' strokeWidth={1.5} />,
    },
  ]

  return (
    <section className='relative z-10 overflow-hidden bg-[#0f172a] px-6 py-24 text-slate-100 md:py-28'>
      <div
        aria-hidden
        className='dark-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_50%,black_30%,transparent_100%)]'
      />
      <div className='relative mx-auto max-w-7xl'>
        <AnimateInView className='mb-16 max-w-2xl'>
          <p className='engineer-bar mb-4'>{t('How It Works')}</p>
          <h2 className='font-display text-3xl leading-[1.1] font-bold tracking-tight text-white md:text-4xl lg:text-5xl'>
            {t('Three steps to get started')}
          </h2>
        </AnimateInView>

        <div className='grid gap-6 md:grid-cols-3 md:gap-8'>
          {steps.map((step, i) => (
            <AnimateInView
              key={step.num}
              delay={i * 150}
              animation='fade-up'
              className='group relative rounded-xl border border-white/10 bg-white/[0.02] p-8 transition-colors duration-200 hover:bg-white/[0.05]'
            >
              <div className='mb-5 flex items-center gap-4'>
                <span className='font-display text-4xl font-black text-[#2b7fff] tabular-nums'>
                  0{step.num}
                </span>
                <div className='flex size-12 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#599dff]'>
                  {step.icon}
                </div>
              </div>
              <h3 className='mb-3 text-lg font-bold text-white'>
                {step.title}
              </h3>
              <p className='text-sm leading-relaxed text-slate-400'>
                {step.desc}
              </p>
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  )
}
