import { faqs } from '../data/clinicData'
import { ChevronDown } from 'lucide-react'

export default function FAQSection() {
  return (
    <section id="faq" className="bg-surface-container-low py-16 sm:py-20">
      <div className="mx-auto max-w-container-max px-6">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary">FAQ</p>
          <h2 className="mt-3 text-3xl font-semibold text-on-surface sm:text-4xl">Pertanyaan Populer</h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <details key={faq.question} className="group rounded-[32px] border border-surface-high bg-surface-bright p-6 shadow-sm">
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-lg font-semibold text-on-surface">
                {faq.question}
                <ChevronDown className="h-5 w-5 text-secondary transition duration-200 group-open:-rotate-180" />
              </summary>
              <p className="mt-4 text-sm leading-7 text-on-surface-variant">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
