import { useState } from 'react'
import {
  cities,
  expertise,
  gallery,
  history,
  interventionVehicle,
  mapsHref,
  pests,
  reasons,
  services,
  site,
  stats,
  steps,
  testimonials,
} from '../data/site'
import { DevisForm } from './DevisForm'
import {
  AwardIcon,
  CheckIcon,
  ClockIcon,
  InstagramIcon,
  LeafIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  ServiceIcon,
  ShieldIcon,
  StarIcon,
} from './Icons'

const img = (file: string, w: number) =>
  `/.netlify/images?url=/img/${file}&w=${w}&fm=webp`

const nav = [
  { href: '#top', label: 'Accueil' },
  { href: '#services', label: 'Nos services' },
  { href: '#nuisibles', label: 'Les nuisibles' },
  { href: '#zones', label: "Zones d'intervention" },
  { href: '#apropos', label: 'À propos' },
  { href: '#contact', label: 'Contact' },
]

const reasonIcons = [ClockIcon, ShieldIcon, AwardIcon, LeafIcon]

function SectionTitle({
  eyebrow,
  title,
  text,
  dark = false,
}: {
  eyebrow: string
  title: string
  text?: string
  dark?: boolean
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <span className={`eyebrow ${dark ? 'text-brand' : ''}`}>{eyebrow}</span>
      <h2 className="mt-4 text-3xl font-black uppercase sm:text-5xl">{title}</h2>
      {text && (
        <p className={`mt-4 text-lg ${dark ? 'text-white/70' : 'text-ink/70'}`}>
          {text}
        </p>
      )}
    </div>
  )
}

export function MarketingPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [pestId, setPestId] = useState<string>(pests[0].id)
  const pest = pests.find((p) => p.id === pestId) ?? pests[0]

  return (
    <div id="top" className="overflow-x-hidden">
      {/* Bandeau horaires / téléphones */}
      <div className="bg-ink text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 text-xs sm:text-sm">
          <span className="flex items-center gap-2">
            <ClockIcon className="h-4 w-4 shrink-0 text-brand" /> {site.hours} ·{' '}
            {site.emergency}
          </span>
          <span className="flex items-center gap-5">
            <a
              href={site.phoneFixeHref}
              className="hidden items-center gap-2 hover:text-brand md:flex"
            >
              <PhoneIcon className="h-4 w-4 text-brand" /> {site.phoneFixe}
            </a>
            <a
              href={site.phoneHref}
              className="flex items-center gap-2 whitespace-nowrap font-semibold hover:text-brand"
            >
              <PhoneIcon className="h-4 w-4 text-brand" /> {site.phone}
            </a>
          </span>
        </div>
      </div>

      {/* En-tête */}
      <header className="sticky top-0 z-40 border-b border-ink/5 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
          <a href="#top" className="flex items-center gap-3">
            <img
              src={img('logo.png', 160)}
              alt={site.name}
              width={56}
              height={57}
              className="h-14 w-14"
            />
            <span className="hidden leading-tight sm:block">
              <span className="block font-display text-lg font-extrabold uppercase">
                Hygiène de l’Ourcq
              </span>
              <span className="block text-xs font-semibold tracking-[0.3em] text-ink/60">
                & FILS
              </span>
            </span>
          </a>
          <nav className="hidden items-center gap-6 xl:flex" aria-label="Principale">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm font-semibold hover:text-brand-dark"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href={site.phoneHref}
              className="btn-primary !py-2.5 text-sm whitespace-nowrap max-[359px]:!px-4"
            >
              <PhoneIcon className="h-4 w-4" /> Urgence 24/7
            </a>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink xl:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label="Menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 h-0.5 w-5 bg-ink transition ${menuOpen ? 'top-1.5 rotate-45' : 'top-0'}`}
                />
                <span
                  className={`absolute left-0 h-0.5 w-5 bg-ink transition ${menuOpen ? 'top-1.5 -rotate-45' : 'top-3'}`}
                />
              </span>
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="border-t border-ink/10 bg-paper px-5 py-4 xl:hidden"
          >
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setMenuOpen(false)}
                className="block py-3 font-display text-lg font-bold"
              >
                {n.label}
              </a>
            ))}
            <a
              href={site.phoneHref}
              className="btn-primary mt-3 w-full"
              onClick={() => setMenuOpen(false)}
            >
              <PhoneIcon className="h-5 w-5" /> {site.phone}
            </a>
          </nav>
        )}
      </header>

      <main>
        {/* Hero */}
        <section className="relative isolate bg-ink text-white">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_50%,var(--color-ink-soft),transparent_70%)]" />
          <div className="mx-auto grid max-w-7xl gap-10 px-5 pt-10 pb-16 sm:pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12 lg:py-28">
            <div className="min-w-0">
              <span className="eyebrow text-brand">
                {site.tagline}
              </span>
              <h1 className="mt-5 text-[clamp(1.625rem,8.2vw,3.25rem)] leading-[1.05] font-black wrap-anywhere uppercase lg:text-[clamp(2.625rem,4.16vw,3.75rem)]">
                Entreprise de dératisation et désinsectisation{' '}
                <span className="text-brand">professionnelle</span>
              </h1>
              <p className="mt-5 max-w-xl text-white/80 sm:mt-6 sm:text-lg">
                Intervention rapide pour éliminer{' '}
                <strong className="text-white">
                  rats, souris, punaises de lit, cafards, frelons
                </strong>{' '}
                et autres nuisibles. Devis gratuit, sans engagement.
              </p>
              <div className="mt-7 grid max-w-sm grid-cols-2 gap-3 sm:mt-10 sm:flex sm:max-w-none sm:flex-wrap sm:gap-4">
                <a href={site.phoneHref} className="btn-primary max-sm:!px-2 max-sm:!py-3 max-sm:text-sm">
                  <PhoneIcon className="h-5 w-5" />
                  <span className="sm:hidden">Appeler</span>
                  <span className="hidden sm:inline">Appeler maintenant</span>
                </a>
                <a href="#contact" className="btn-outline text-white max-sm:!px-2 max-sm:!py-3 max-sm:text-sm">
                  <span className="sm:hidden">Devis gratuit</span>
                  <span className="hidden sm:inline">Demander un devis</span>
                </a>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-3 text-sm font-semibold text-white/90 sm:mt-10 sm:gap-x-8">
                <li>
                  <a href="#avis" className="flex items-center gap-2 hover:text-brand">
                    <StarIcon className="h-4 w-4 text-brand" /> Avis Google
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <ClockIcon className="h-5 w-5 text-brand" /> Intervention 7j/7
                </li>
                <li className="flex items-center gap-2">
                  <AwardIcon className="h-5 w-5 text-brand" /> +{site.years} ans
                  d’expertise
                </li>
              </ul>
            </div>
            <div className="relative mx-auto w-full max-w-md">
              <img
                src={img(interventionVehicle.file, 960)}
                srcSet={`${img(interventionVehicle.file, 480)} 480w, ${img(interventionVehicle.file, 960)} 960w`}
                sizes="(max-width: 488px) calc(100vw - 40px), 448px"
                alt={interventionVehicle.alt}
                width={960}
                height={960}
                fetchPriority="high"
                className="aspect-square w-full rounded-[2rem] object-cover ring-2 ring-brand/50"
              />
              <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl bg-brand p-4 text-ink shadow-xl sm:-left-8">
                <CheckIcon className="h-8 w-8" />
                <div>
                  <p className="font-display text-lg font-black leading-none">
                    Devis gratuit
                  </p>
                  <p className="text-sm font-semibold">Sans engagement</p>
                </div>
              </div>
              <div className="absolute -top-6 left-2 w-24 rounded-full bg-white p-2 shadow-xl motion-safe:animate-float sm:-right-6 sm:left-auto sm:w-28">
                <img
                  src={img('logo.png', 240)}
                  alt=""
                  width={240}
                  height={246}
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
          <div className="hazard h-3" />
        </section>

        {/* Chiffres */}
        <section aria-label="Chiffres clés" className="bg-brand">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-10 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display text-3xl font-black sm:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-ink/75">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-24 py-24">
          <div className="mx-auto max-w-7xl px-5">
            <SectionTitle
              eyebrow="Nos services"
              title="Des solutions professionnelles pour chaque nuisible"
              text="Dératisation, désinsectisation, désinfection : nous intervenons rapidement et efficacement pour éliminer tous types de nuisibles de votre habitat ou local professionnel."
            />
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((s) => (
                <article
                  key={s.id}
                  className="group relative flex flex-col overflow-hidden rounded-3xl border-2 border-ink/5 bg-white p-7 transition hover:-translate-y-1 hover:border-ink hover:shadow-[8px_8px_0_0_var(--color-brand)]"
                >
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink text-brand transition group-hover:bg-brand group-hover:text-ink">
                    <ServiceIcon name={s.icon} className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 text-xl font-extrabold">{s.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-brand-dark">
                    {s.pest}
                  </p>
                  <p className="mt-4 flex-1 text-ink/70">{s.description}</p>
                  <a
                    href="#contact"
                    className="mt-6 inline-flex items-center gap-2 font-display text-sm font-bold underline decoration-brand decoration-2 underline-offset-4"
                  >
                    En savoir plus →
                  </a>
                </article>
              ))}
              <a
                href={site.phoneHref}
                className="flex flex-col justify-between gap-4 rounded-3xl bg-ink p-7 text-white transition hover:-translate-y-1 sm:col-span-2 md:flex-row md:items-center lg:col-span-4"
              >
                <span className="eyebrow text-brand">Urgence ?</span>
                <span>
                  <span className="block font-display text-2xl font-black uppercase">
                    Appelez-nous
                  </span>
                  <span className="mt-2 flex items-center gap-2 font-display text-xl font-bold text-brand">
                    <PhoneIcon className="h-5 w-5" /> {site.phone}
                  </span>
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* Comprendre les nuisibles */}
        <section id="nuisibles" className="scroll-mt-24 bg-white py-24">
          <div className="mx-auto max-w-7xl px-5">
            <SectionTitle
              eyebrow="Comprendre les nuisibles"
              title="Identifiez votre problème"
              text="Apprenez à reconnaître les signes d'infestation et les risques associés à chaque nuisible. Cette information vous aidera à réagir rapidement."
            />
            <div
              className="mt-12 flex flex-wrap justify-center gap-3"
              role="tablist"
              aria-label="Nuisibles"
            >
              {pests.map((p) => {
                const active = p.id === pest.id
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    id={`tab-${p.id}`}
                    aria-selected={active}
                    aria-controls="pest-panel"
                    onClick={() => setPestId(p.id)}
                    className={`flex items-center gap-2 rounded-full border-2 px-5 py-2.5 font-display text-sm font-bold transition ${active ? 'border-ink bg-ink text-brand' : 'border-ink/10 hover:border-ink'}`}
                  >
                    <ServiceIcon name={p.icon} className="h-5 w-5" />
                    {p.name}
                  </button>
                )
              })}
            </div>
            <div
              id="pest-panel"
              role="tabpanel"
              aria-labelledby={`tab-${pest.id}`}
              className="mt-10 rounded-3xl border-2 border-ink/5 bg-paper p-6 sm:p-10"
            >
              <div className="flex items-center gap-4">
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-brand">
                  <ServiceIcon name={pest.icon} className="h-8 w-8" />
                </span>
                <div>
                  <h3 className="text-2xl font-black uppercase">{pest.name}</h3>
                  <p className="text-ink/70">{pest.description}</p>
                </div>
              </div>
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {[
                  { t: "Signes d'infestation", items: pest.signs, c: 'bg-white' },
                  { t: 'Risques pour la santé', items: pest.risks, c: 'bg-ink text-white' },
                  { t: 'Prévention', items: pest.prevention, c: 'bg-brand-soft ring-1 ring-brand/30' },
                ].map((col) => (
                  <div key={col.t} className={`rounded-2xl p-6 ${col.c}`}>
                    <h4 className="font-display text-lg font-extrabold">{col.t}</h4>
                    <ul className="mt-4 space-y-3">
                      {col.items.map((it) => (
                        <li key={it} className="flex gap-3 text-sm">
                          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-ink">
                            <CheckIcon className="h-3.5 w-3.5" />
                          </span>
                          <span className="opacity-90">{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl bg-ink p-6 text-white sm:flex-row">
                <p className="font-display text-lg font-bold">
                  Vous avez identifié ces signes ?{' '}
                  <span className="text-brand">N’attendez pas, contactez-nous !</span>
                </p>
                <a href="#contact" className="btn-primary shrink-0">
                  Demander une intervention
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Pourquoi nous choisir / À propos */}
        <section id="apropos" className="scroll-mt-24 py-24">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div className="mx-auto w-full max-w-sm overflow-hidden rounded-3xl bg-ink text-white">
              <div className="p-8 sm:p-10">
                <span className="eyebrow text-brand">Une histoire de famille</span>
                <p className="mt-6 font-display text-7xl font-black leading-none text-brand sm:text-8xl">
                  {site.since}
                </p>
                <p className="mt-2 text-sm font-semibold text-white/75">Année de création</p>
                <p className="mt-7 border-t border-white/20 pt-5 font-display text-xl font-bold">
                  {site.director} prend le relais
                </p>
              </div>
              <div className="hazard h-2" />
            </div>
            <div>
              <span className="eyebrow">À propos</span>
              <h2 className="mt-4 text-3xl font-black uppercase sm:text-5xl">
                {history.title}
              </h2>
              <p className="mt-5 text-lg font-semibold">{history.handover}</p>
              <p className="mt-3 text-lg text-ink/70">{history.ambition}</p>
              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                {reasons.map((r, i) => {
                  const Icon = reasonIcons[i % reasonIcons.length]
                  return (
                    <div key={r.title} className="flex gap-4">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink text-brand">
                        <Icon className="h-6 w-6" />
                      </span>
                      <div>
                        <h3 className="font-extrabold">{r.title}</h3>
                        <p className="mt-1 text-sm text-ink/70">{r.text}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
              <div className="mt-10 rounded-3xl bg-white p-6 ring-1 ring-ink/5">
                <h3 className="font-display font-extrabold">
                  Nos domaines d’expertise
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {expertise.map((e) => (
                    <li
                      key={e}
                      className="rounded-full bg-brand-soft px-4 py-1.5 text-sm font-semibold ring-1 ring-brand/30"
                    >
                      {e}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs text-ink/50">SIRET : {site.siret}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Processus */}
        <section className="bg-ink py-24 text-white">
          <div className="mx-auto max-w-7xl px-5">
            <SectionTitle
              dark
              eyebrow="Notre processus"
              title="Une intervention en 3 étapes"
              text="Notre méthode éprouvée garantit une élimination efficace et durable des nuisibles."
            />
            <ol className="mt-14 grid gap-8 md:grid-cols-3">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className="relative rounded-3xl border-2 border-white/10 p-8 text-center"
                >
                  <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand font-display text-2xl font-black text-ink">
                    {i + 1}
                  </span>
                  <h3 className="mt-6 text-xl font-extrabold">{s.title}</h3>
                  <p className="mt-2 text-white/70">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Zones */}
        <section id="zones" className="scroll-mt-24 bg-white py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="eyebrow">Zones d’intervention</span>
              <h2 className="mt-4 text-3xl font-black uppercase sm:text-5xl">
                Nous intervenons en Seine-et-Marne et Île-de-France
              </h2>
              <p className="mt-4 text-lg text-ink/70">
                Intervention rapide dans tout le département 77 et les
                départements limitrophes. Contactez-nous pour vérifier notre
                disponibilité dans votre secteur.
              </p>
              <p className="mt-8 font-display font-bold">
                Votre ville n’est pas listée ?
              </p>
              <a href={site.phoneHref} className="btn-primary mt-3">
                <PhoneIcon className="h-5 w-5" /> Contactez-nous pour vérifier
              </a>
            </div>
            <ul className="flex flex-wrap gap-3">
              {cities.map((c) => (
                <li
                  key={c}
                  className="flex items-center gap-2 rounded-full border-2 border-ink/10 px-4 py-2 text-sm font-semibold"
                >
                  <PinIcon className="h-4 w-4 text-brand-dark" /> {c}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Témoignages */}
        <section id="avis" className="scroll-mt-24 py-24">
          <div className="mx-auto max-w-7xl px-5">
            <SectionTitle
              eyebrow="Avis Google"
              title="Ce que disent nos clients"
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <figure
                  key={t.name}
                  className="flex flex-col rounded-3xl border border-ink/10 bg-white p-7"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-display text-sm font-bold">{t.rating}/5</span>
                    <span className="flex gap-1 text-brand-dark" aria-hidden="true">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <StarIcon key={i} className="h-4 w-4" />
                      ))}
                    </span>
                  </div>
                  <blockquote className="mt-4 flex-1 text-ink/80">« {t.text} »</blockquote>
                  <figcaption className="mt-6 border-t border-ink/10 pt-4">
                    <span className="block font-display font-bold">{t.name}</span>
                    <span className="text-sm text-ink/65">Avis Google</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-7 text-center">
              <a href={mapsHref} className="text-sm font-semibold underline underline-offset-4">
                Retrouver l’entreprise sur Google Maps
              </a>
            </div>
          </div>
        </section>

        {/* Galerie */}
        <section id="galerie" className="scroll-mt-24 bg-white py-24">
          <div className="mx-auto max-w-7xl px-5">
            <SectionTitle
              eyebrow="Galerie"
              title="Nos interventions"
              text="Découvrez notre équipement professionnel et nos interventions sur le terrain."
            />
            <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-6">
              {gallery.map((g, index) => (
                <li
                  key={g.file}
                  className={`group relative overflow-hidden rounded-3xl bg-ink ${index === 0 ? 'col-span-2' : ''} ${index < 2 ? 'md:col-span-3' : 'md:col-span-2'}`}
                >
                  <img
                    src={img(g.file, 600)}
                    alt={g.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-4 pt-10 text-sm font-semibold text-white">
                    {g.alt}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="relative scroll-mt-24 bg-ink py-24 text-white">
          <div className="hazard absolute inset-x-0 top-0 h-3" />
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:items-start">
            <div>
              <span className="eyebrow text-brand">Contact</span>
              <h2 className="mt-4 text-3xl font-black uppercase sm:text-5xl">
                Demandez votre <span className="text-brand">devis gratuit</span>
              </h2>
              <p className="mt-5 text-lg text-white/75">
                Contactez-nous par téléphone ou remplissez le formulaire. Nous
                vous répondons sous 24h.
              </p>
              <h3 className="mt-10 font-display text-lg font-extrabold">
                Nos coordonnées
              </h3>
              <ul className="mt-5 space-y-5">
                {[
                  { icon: PhoneIcon, label: 'Téléphone fixe', value: site.phoneFixe, href: site.phoneFixeHref },
                  { icon: PhoneIcon, label: 'Mobile / Urgences', value: site.phone, href: site.phoneHref, strong: true },
                  { icon: MailIcon, label: 'E-mail', value: site.email, href: `mailto:${site.email}` },
                  { icon: PinIcon, label: 'Adresse', value: `${site.address}, ${site.city}` },
                  { icon: ClockIcon, label: 'Horaires', value: `${site.hours} · ${site.emergency}` },
                ].map((c) => {
                  const inner = (
                    <>
                      <span
                        className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${c.strong ? 'bg-brand text-ink' : 'bg-white/10 text-brand'}`}
                      >
                        <c.icon className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-sm text-white/60">{c.label}</span>
                        <span className={c.strong ? 'font-display text-xl font-bold' : 'font-semibold'}>
                          {c.value}
                        </span>
                      </span>
                    </>
                  )
                  return (
                    <li key={c.label}>
                      {c.href ? (
                        <a href={c.href} className="flex items-center gap-4 hover:text-brand">
                          {inner}
                        </a>
                      ) : (
                        <span className="flex items-center gap-4">{inner}</span>
                      )}
                    </li>
                  )
                })}
              </ul>
              <div className="mt-10 rounded-3xl bg-brand p-6 text-ink">
                <p className="font-display text-xl font-black uppercase">
                  Besoin d’une intervention urgente ?
                </p>
                <p className="mt-1 text-sm font-semibold text-ink/75">
                  Appelez-nous directement pour une prise en charge immédiate
                </p>
                <a
                  href={site.phoneHref}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-display font-bold text-brand"
                >
                  <PhoneIcon className="h-5 w-5" /> {site.phone}
                </a>
              </div>
            </div>
            <DevisForm />
          </div>
        </section>
      </main>

      <footer className="bg-ink-soft text-white/70">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <img
              src={img('logo.png', 200)}
              alt={site.name}
              className="h-20 w-20 rounded-full bg-white p-1"
            />
            <p className="mt-4">
              Expert en dératisation, désinsectisation et désinfection depuis{' '}
              {site.since} en Seine-et-Marne et Île-de-France.
            </p>
            <a
              href={site.instagramHref}
              className="mt-4 inline-flex items-center gap-2 font-semibold text-white hover:text-brand"
            >
              <InstagramIcon className="h-5 w-5 text-brand" /> Suivez-nous sur Instagram
            </a>
          </div>
          <div>
            <h3 className="font-display font-bold text-white">Nos services</h3>
            <ul className="mt-4 space-y-2">
              {services.slice(0, 7).map((s) => (
                <li key={s.id}>
                  <a href="#services" className="hover:text-brand">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display font-bold text-white">Liens rapides</h3>
            <ul className="mt-4 space-y-2">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="hover:text-brand">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display font-bold text-white">Contact</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <a href={site.phoneFixeHref} className="hover:text-brand">
                  {site.phoneFixe}
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className="hover:text-brand">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-brand">
                  {site.email}
                </a>
              </li>
              <li>
                {site.address}
                <br />
                {site.city}
              </li>
            </ul>
            <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-5">
              <a href={site.url} aria-label="Ouvrir le site">
                <img
                  src={site.qrCodePath}
                  alt="QR code du site"
                  width={104}
                  height={104}
                  loading="lazy"
                  className="size-26 max-w-none rounded bg-white"
                />
              </a>
              <div>
                <p className="font-semibold text-white">Le site sur votre mobile</p>
                <a
                  href={site.qrCodePath}
                  download
                  className="mt-1 inline-block text-xs text-brand underline underline-offset-4"
                >
                  Télécharger le QR code
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs md:flex-row">
            <span>
              © {new Date().getFullYear()} {site.shortName}. Tous droits réservés.
            </span>
            <span>SIRET {site.siret}</span>
          </div>
        </div>
      </footer>

      {/* Bouton d'appel flottant */}
      <a
        href={site.phoneHref}
        aria-label={`Appeler le ${site.phone}`}
        className="fixed bottom-5 right-5 z-50 grid h-16 w-16 place-items-center rounded-full bg-brand text-ink shadow-xl ring-4 ring-ink"
      >
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-brand" />
        <PhoneIcon className="relative h-7 w-7" />
      </a>
    </div>
  )
}
