import { BadgeCheck, Flame, Sparkles } from 'lucide-react'
import { methods } from '../data/clinicData'

export default function CircumcisionMethods() {
  return (
    <section id="methods" className="py-16 sm:py-20">
      <div className="mx-auto max-w-container-max px-6">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary">Metode Sunat</p>
          <h2 className="mt-3 text-3xl font-semibold text-on-surface sm:text-4xl">Metode yang Kami Sediakan</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {methods.map((method) => (
            <article key={method.title} className="rounded-[32px] border border-surface-high bg-surface-bright p-8 shadow-soft">
              <div className="mb-6 inline-flex items-center gap-3 rounded-full bg-secondary-container/10 px-4 py-2 text-sm font-semibold text-secondary">
                <BadgeCheck size={18} />
                {method.age}
              </div>
              <h3 className="text-2xl font-semibold text-on-surface">{method.title}</h3>
              <p className="mt-3 text-sm text-on-surface-variant">{method.subtitle}</p>
              <div className="mt-6 space-y-3">
                {method.benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3 rounded-2xl border border-surface-high bg-surface-low px-4 py-3 text-sm text-on-surface">
                    <Sparkles size={18} className="text-accent" />
                    {benefit}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
