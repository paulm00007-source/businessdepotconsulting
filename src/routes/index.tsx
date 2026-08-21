import { createFileRoute } from '@tanstack/react-router'

const PHONE_DISPLAY = '0802 320 0801'
const PHONE_TEL = '+2348023200801'
const WHATSAPP_LINK = 'https://wa.me/2348023200801'
const ADDRESS = '5 Ishola Bello Street, Off Iyalla Street, Alausa, Lagos'
const MAPS_LINK =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('Business Depot Consulting, ' + ADDRESS)

export const Route = createFileRoute('/')({
  component: HomePage,
})

const services = [
  {
    title: 'Business Plans',
    copy: 'Bankable, investor-ready business plans built around real numbers and a clear path to funding.',
  },
  {
    title: 'Feasibility Studies',
    copy: 'Market and financial feasibility work that tells you honestly whether an idea is worth backing.',
  },
  {
    title: 'Corporate Advisory',
    copy: 'Structuring, registration and growth advisory for companies moving from idea to institution.',
  },
]

function HomePage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <About />
        <Reviews />
        <Location />
        <CallToAction />
      </main>
      <SiteFooter />
    </div>
  )
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-[var(--line)] bg-[var(--paper)]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-lg font-semibold tracking-tight text-[var(--forest)]">
          Business Depot <span className="text-[var(--gold)]">Consulting</span>
        </a>
        <nav className="hidden gap-8 text-sm font-medium text-[var(--ink)]/80 md:flex">
          <a href="#services" className="hover:text-[var(--forest)]">Services</a>
          <a href="#about" className="hover:text-[var(--forest)]">About</a>
          <a href="#reviews" className="hover:text-[var(--forest)]">Reviews</a>
          <a href="#location" className="hover:text-[var(--forest)]">Location</a>
        </nav>
        <a
          href={`tel:${PHONE_TEL}`}
          className="rounded-full bg-[var(--forest)] px-5 py-2 text-sm font-semibold text-[var(--paper)] transition hover:bg-[var(--forest-2)]"
        >
          Call Us
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(1100px 500px at 85% -10%, rgba(185,138,61,0.16), transparent 60%), linear-gradient(180deg, #f7f4ec 0%, #efe9db 100%)',
        }}
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1.1fr_0.9fr] md:py-32">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--forest)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)]" />
            Business to Business Service · Open Now
          </div>
          <h1 className="font-display text-4xl leading-[1.08] tracking-tight text-[var(--ink)] sm:text-5xl md:text-6xl">
            Business plans that get taken seriously.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[var(--ink)]/70">
            Business Depot Consulting builds the documents, numbers and strategy
            behind Lagos businesses that raise capital, register properly and
            grow with a plan — not guesswork.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={`tel:${PHONE_TEL}`}
              className="rounded-full bg-[var(--forest)] px-7 py-3.5 text-sm font-semibold text-[var(--paper)] shadow-lg shadow-[var(--forest)]/20 transition hover:bg-[var(--forest-2)]"
            >
              Call {PHONE_DISPLAY}
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[var(--forest)]/30 px-7 py-3.5 text-sm font-semibold text-[var(--forest)] transition hover:border-[var(--forest)] hover:bg-white"
            >
              Chat on WhatsApp
            </a>
          </div>
          <div className="mt-10 flex items-center gap-4 text-sm text-[var(--ink)]/70">
            <Stars />
            <span className="font-semibold text-[var(--ink)]">5.0</span>
            <span>· 1 review · Closes 6 pm</span>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="relative w-full max-w-sm rounded-3xl border border-[var(--line)] bg-white/70 p-8 shadow-xl shadow-[var(--forest)]/5">
            <p className="font-display text-sm uppercase tracking-[0.2em] text-[var(--gold)]">At a glance</p>
            <dl className="mt-6 space-y-5 text-sm">
              <div className="flex justify-between gap-4 border-b border-[var(--line)] pb-4">
                <dt className="text-[var(--ink)]/60">Category</dt>
                <dd className="text-right font-medium">Business to business service</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[var(--line)] pb-4">
                <dt className="text-[var(--ink)]/60">Hours</dt>
                <dd className="text-right font-medium">Open · Closes 6 pm</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[var(--line)] pb-4">
                <dt className="text-[var(--ink)]/60">Rating</dt>
                <dd className="text-right font-medium">5.0 (1 review)</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--ink)]/60">Distance</dt>
                <dd className="text-right font-medium">1.2 km from Alausa</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

function Stars() {
  return (
    <div className="flex gap-0.5 text-[var(--gold)]">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
          <path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.6-4.1 6.1-.6z" />
        </svg>
      ))}
    </div>
  )
}

function Services() {
  return (
    <section id="services" className="border-t border-[var(--line)] bg-white/50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-display text-sm uppercase tracking-[0.25em] text-[var(--gold)]">What we do</p>
        <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight text-[var(--ink)] sm:text-4xl">
          Practical consulting, built around your numbers
        </h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-8 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[var(--forest)]/10"
            >
              <span className="font-display text-3xl text-[var(--gold)]">0{i + 1}</span>
              <h3 className="mt-4 text-xl font-semibold text-[var(--forest)]">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink)]/70">{service.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-2 md:items-center">
        <div>
          <p className="font-display text-sm uppercase tracking-[0.25em] text-[var(--gold)]">About us</p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-[var(--ink)] sm:text-4xl">
            Rooted in Alausa, working across Lagos
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-[var(--ink)]/70">
            Business Depot Consulting sits just off Iyalla Street in Alausa,
            close to the businesses and institutions it serves. The focus is
            narrow on purpose: help owners and founders put together a
            business plan that stands up to scrutiny — from banks, investors
            or their own board.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-[var(--ink)]/70">
            Every engagement starts with a conversation, not a template.
          </p>
        </div>
        <div className="rounded-3xl border border-[var(--line)] bg-[var(--forest)] p-10 text-[var(--paper)]">
          <p className="font-display text-2xl leading-snug">
            “A clear plan on paper is what turns an idea into something a
            bank, a partner, or a board can actually say yes to.”
          </p>
          <p className="mt-6 text-sm uppercase tracking-widest text-[var(--gold-light)]">
            Business Depot Consulting
          </p>
        </div>
      </div>
    </section>
  )
}

function Reviews() {
  return (
    <section id="reviews" className="border-t border-[var(--line)] bg-white/50 py-24">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="font-display text-sm uppercase tracking-[0.25em] text-[var(--gold)]">Reviews</p>
        <h2 className="mt-3 font-display text-3xl tracking-tight text-[var(--ink)] sm:text-4xl">
          What clients say
        </h2>
        <div className="mt-12 rounded-3xl border border-[var(--line)] bg-[var(--paper)] p-10">
          <div className="flex justify-center">
            <Stars />
          </div>
          <p className="mt-6 font-display text-xl leading-relaxed text-[var(--ink)]">
            “Trusted for business plans that get results.”
          </p>
          <p className="mt-6 text-sm font-semibold text-[var(--forest)]">5.0 out of 5 · 1 review</p>
        </div>
      </div>
    </section>
  )
}

function Location() {
  return (
    <section id="location" className="py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-2">
        <div>
          <p className="font-display text-sm uppercase tracking-[0.25em] text-[var(--gold)]">Find us</p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-[var(--ink)] sm:text-4xl">
            Visit the office
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-[var(--ink)]/70">{ADDRESS}</p>
          <p className="mt-2 text-sm text-[var(--ink)]/60">1.2 km from Alausa · Open · Closes 6 pm</p>
          <a
            href={MAPS_LINK}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--forest)]/30 px-6 py-3 text-sm font-semibold text-[var(--forest)] transition hover:border-[var(--forest)] hover:bg-white"
          >
            Get Directions →
          </a>
        </div>
        <div className="overflow-hidden rounded-3xl border border-[var(--line)] shadow-lg shadow-[var(--forest)]/10">
          <iframe
            title="Business Depot Consulting map"
            className="h-full min-h-[320px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`}
          />
        </div>
      </div>
    </section>
  )
}

function CallToAction() {
  return (
    <section className="border-t border-[var(--line)] bg-[var(--forest)] py-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 text-center">
        <h2 className="font-display text-3xl tracking-tight text-[var(--paper)] sm:text-4xl">
          Ready to put your plan on paper?
        </h2>
        <p className="max-w-xl text-[var(--paper)]/70">
          Call or message Business Depot Consulting today and start building a
          business plan that opens doors.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={`tel:${PHONE_TEL}`}
            className="rounded-full bg-[var(--gold)] px-7 py-3.5 text-sm font-semibold text-[var(--forest-2)] transition hover:bg-[var(--gold-light)]"
          >
            Call {PHONE_DISPLAY}
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[var(--paper)]/30 px-7 py-3.5 text-sm font-semibold text-[var(--paper)] transition hover:bg-white/10"
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  )
}

function SiteFooter() {
  return (
    <footer className="border-t border-[var(--line)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-[var(--ink)]/60 md:flex-row">
        <span>© {new Date().getFullYear()} Business Depot Consulting. All rights reserved.</span>
        <span>{ADDRESS}</span>
      </div>
    </footer>
  )
}
