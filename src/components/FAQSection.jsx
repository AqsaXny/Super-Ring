import { ChevronDown } from 'lucide-react'
import { faqs } from '../data/clinicData'

export default function FAQSection() {
  return (
    <section
      id="faq"
      className="overflow-hidden bg-surface-container-low py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-container-max px-4 sm:px-6">
        <div className="mb-8 text-center sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary sm:text-sm">
            FAQ
          </p>
          <h2 className="mt-2.5 text-2xl font-semibold text-on-surface sm:mt-3 sm:text-3xl lg:text-4xl">
            Pertanyaan Populer
          </h2>
        </div>

        <div className="space-y-3.5 sm:space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-surface-high bg-surface-bright p-5 shadow-sm sm:rounded-[32px] sm:p-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-on-surface sm:text-lg">
                <span>{faq.question}</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-secondary transition duration-200 group-open:-rotate-180" />
              </summary>
              <p className="mt-3.5 text-sm leading-relaxed text-on-surface-variant sm:mt-4 sm:leading-7">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
