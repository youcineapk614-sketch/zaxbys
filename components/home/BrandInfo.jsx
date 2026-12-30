import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import DataTable from "@/components/ui/DataTable";
import { customerService, history, hours, howToOrder, payments, review } from "@/data/brandInfo";

function HowToOrder() {
  return (
    <div>
      <SectionHeading title={howToOrder.title} description={howToOrder.intro} />

      <h3 className="mb-4 font-display text-xl font-bold">How to Order Online/App</h3>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {howToOrder.steps.map((step, i) => (
          <li key={step.title} className="relative rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
            <span className="grid size-10 place-items-center rounded-full bg-brand-red font-display text-lg font-extrabold text-white">
              {i + 1}
            </span>
            <p className="mt-3 font-display font-bold text-brand-navy">{step.title}</p>
            <p className="mt-1 text-sm text-ink/70">{step.text}</p>
          </li>
        ))}
      </ol>

      <h3 className="mb-4 mt-10 font-display text-xl font-bold">Key Ordering Methods</h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {howToOrder.methods.map((method) => (
          <div key={method.title} className="rounded-2xl border-t-4 border-brand-yellow bg-white p-5 shadow-sm ring-1 ring-black/5">
            <p className="font-display font-bold text-brand-navy">{method.title}</p>
            <p className="mt-1 text-sm text-ink/70">{method.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 rounded-2xl bg-brand-yellow/20 p-5 sm:grid-cols-2">
        {howToOrder.tips.map((tip) => (
          <p key={tip.title} className="text-sm text-ink/80">
            <strong className="text-brand-navy">💡 {tip.title}:</strong> {tip.text}
          </p>
        ))}
      </div>
    </div>
  );
}

function Hours() {
  return (
    <div id="hours" className="scroll-mt-20">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <SectionHeading title={hours.title} description={hours.intro} />
        <div className="space-y-4">
          <div className="rounded-3xl bg-brand-navy p-8 text-center text-white">
            <p className="text-sm uppercase tracking-wider text-white/60">Typical hours (daily)</p>
            <p className="mt-2 font-display text-4xl font-extrabold text-brand-yellow sm:text-5xl">{hours.typical}</p>
          </div>
          <dl className="grid gap-3 sm:grid-cols-3">
            {hours.details.map((detail) => (
              <div key={detail.label} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
                <dt className="text-xs font-bold uppercase tracking-wider text-brand-red">{detail.label}</dt>
                <dd className="mt-1 text-sm text-ink/75">{detail.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="space-y-2 text-sm text-ink/75">
            {hours.notes.map((note) => (
              <li key={note} className="flex gap-2">
                <span className="text-brand-red">•</span>
                {note}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="mb-4 font-display text-xl font-bold">Zaxby&apos;s Hours by Day</h3>
          <DataTable columns={["Day", "Opens", "Closes"]} rows={hours.byDay} note="Drive-thru may stay open later than the dining room." />
          <h3 className="mb-3 mt-8 font-display text-xl font-bold">Best Times to Go</h3>
          <ul className="space-y-2">
            {hours.bestTimes.map((time) => (
              <li key={time.title} className="text-sm text-ink/75">
                <strong className="text-brand-navy">{time.title}:</strong> {time.text}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-display text-xl font-bold">Zaxby&apos;s Holiday Hours</h3>
          <DataTable columns={["Holiday", "Typical status"]} rows={hours.holidays} note={hours.holidayNote} />
        </div>
      </div>
    </div>
  );
}

function Review() {
  return (
    <div>
      <SectionHeading title={review.title} description={review.summary} />
      <h3 className="mb-4 font-display text-xl font-bold">Key Takeaways from Reviews</h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {review.takeaways.map((takeaway) => (
          <div key={takeaway.title} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
            <p className="font-display font-bold text-brand-navy">{takeaway.title}</p>
            <p className="mt-1 text-sm text-ink/70">{takeaway.text}</p>
          </div>
        ))}
      </div>
      <h3 className="mb-4 mt-10 font-display text-xl font-bold">Commonly Mentioned Items</h3>
      <ul className="flex flex-wrap gap-3">
        {review.mentioned.map((item) => (
          <li key={item.title} className="rounded-full bg-white px-4 py-2 text-sm shadow-sm ring-1 ring-black/5">
            <strong className="text-brand-red">{item.title}</strong>
            <span className="text-ink/70"> — {item.text}</span>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-ink/70">
        {review.universityNote}{" "}
        <Link href={review.universityHref} className="font-semibold text-brand-red hover:underline">
          Zaxby&apos;s University →
        </Link>
      </p>
    </div>
  );
}

function Payments() {
  return (
    <div id="payment-methods" className="scroll-mt-20">
      <SectionHeading title={payments.title} description={payments.intro} />
      <DataTable columns={["Method", "Accepted?", "Notes"]} rows={payments.methods} note={payments.methodsNote} />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-4 py-1.5 text-sm font-bold text-white">
            ✓ {payments.applePayAnswer}, accepted
          </span>
          <h3 className="mt-4 text-2xl font-extrabold sm:text-3xl">{payments.applePayTitle}</h3>
          <p className="mt-4 leading-relaxed text-ink/75">{payments.applePaySummary}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {payments.details.map((detail) => (
            <div key={detail.title} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
              <p className="font-display font-bold text-brand-navy">{detail.title}</p>
              <p className="mt-1 text-sm text-ink/70">{detail.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CustomerService() {
  return (
    <div>
      <SectionHeading title={customerService.title} description={customerService.intro} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {customerService.contacts.filter((contact) => contact.value !== "TBD").map((contact) => (
          <div key={contact.label} className="flex flex-col rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-red">{contact.label}</p>
            {contact.type === "phone" ? (
              <a
                href={`tel:${contact.value.replace(/[^0-9+]/g, "")}`}
                className="mt-2 font-display text-2xl font-extrabold text-brand-navy hover:text-brand-red"
              >
                {contact.value}
              </a>
            ) : contact.type === "email" ? (
              <a href={`mailto:${contact.value}`} className="mt-2 break-all font-semibold text-brand-navy hover:text-brand-red">
                {contact.value}
              </a>
            ) : (
              <p className="mt-2 font-semibold text-brand-navy">{contact.value}</p>
            )}
            {contact.note && <p className="mt-1 text-xs text-ink/65">{contact.note}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

function History() {
  return (
    <div className="grid gap-8 rounded-3xl bg-brand-navy p-8 text-white sm:p-12 lg:grid-cols-[1.6fr_1fr]">
      <div>
        <h2 className="text-3xl font-extrabold text-white">{history.title}</h2>
        {history.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="mt-4 leading-relaxed text-white/80">
            {paragraph}
          </p>
        ))}
      </div>
      <dl className="grid grid-cols-2 gap-3 self-center">
        {history.facts.map((fact) => (
          <div key={fact.label} className="rounded-2xl bg-white/10 p-4">
            <dt className="text-xs font-bold uppercase tracking-wider text-brand-yellow">{fact.label}</dt>
            <dd className="mt-1 font-display font-bold text-white">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function BrandInfo() {
  return (
    <section id="brand-info" className="scroll-mt-20 bg-cream py-16" aria-label="About Zaxby's">
      <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6">
        <HowToOrder />
        <Hours />
        <Review />
        <Payments />
        <CustomerService />
        <History />
      </div>
    </section>
  );
}
