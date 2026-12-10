import { BadgeCheck, Sparkles } from 'lucide-react'
import { methods } from '../data/clinicData'

export default function CircumcisionMethods() {
  return (
    <section id="methods" className="overflow-hidden py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-container-max px-4 sm:px-6">
        <div className="mb-8 text-center sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary sm:text-sm">
            Metode Sunat
          </p>
          <h2 className="mt-2.5 text-2xl font-semibold text-on-surface sm:mt-3 sm:text-3xl lg:text-4xl">
            Metode yang Kami Sediakan
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {methods.map((method) => (
            <article
              key={method.title}
              className="flex flex-col rounded-3xl border border-surface-high bg-surface-bright p-5 shadow-soft sm:rounded-[32px] sm:p-8"
            >
              <div className="mb-5 inline-flex w-fit items-center gap-2.5 rounded-full bg-secondary-container/15 px-3.5 py-2 text-xs font-semibold text-secondary sm:mb-6 sm:px-4 sm:text-sm">
                <BadgeCheck size={17} className="shrink-0" />
                <span>{method.age}</span>
              </div>
              <h3 className="text-xl font-semibold text-on-surface sm:text-2xl">
                {method.title}
              </h3>
              <p className="mt-2 text-sm text-on-surface-variant">{method.subtitle}</p>
              <div className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-3">
                {method.benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-center gap-3 rounded-2xl border border-surface-high bg-surface-low px-4 py-3 text-sm text-on-surface"
                  >
                    <Sparkles size={17} className="shrink-0 text-accent" />
                    <span>{benefit}</span>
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
