import { useRef, useState, type FormEvent } from 'react'
import { devisForm, problemTypes, site } from '../data/site'
import { CheckIcon } from './Icons'

type Status = 'idle' | 'pending' | 'error' | 'success'

export function DevisForm() {
  const [status, setStatus] = useState<Status>('idle')
  const submitting = useRef(false)
  const formRef = useRef<HTMLFormElement>(null)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current) return
    const payload: Record<string, string> = {
      'access_key': devisForm.accessKey,
      subject: "Nouvelle demande de devis — Hygiène de l'Ourcq",
      'from_name': "Site Hygiène de l'Ourcq",
    }
    new FormData(event.currentTarget).forEach((value, key) => {
      if (key !== 'subject' && key !== 'bot-field') payload[key] = String(value)
    })
    submitting.current = true
    setStatus('pending')
    try {
      const response = await fetch(devisForm.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000),
      })
      const result: unknown = await response.json().catch(() => null)
      if (!response.ok || (typeof result === 'object' && result !== null && 'success' in result && (result as { success?: boolean }).success === false))
        throw new Error('not accepted')
      setStatus('success')
      formRef.current?.reset()
    } catch {
      setStatus('error')
    } finally {
      submitting.current = false
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        className="flex flex-col items-center rounded-3xl bg-white p-10 text-center text-ink shadow-2xl"
      >
        <span className="mb-5 grid h-16 w-16 place-items-center rounded-full bg-brand">
          <CheckIcon className="h-8 w-8" />
        </span>
        <h3 className="mb-2 text-2xl font-extrabold">Demande envoyée !</h3>
        <p className="mb-6 text-ink/70">
          Merci, nous vous rappelons au plus vite. Pour une urgence, appelez
          directement le{' '}
          <a href={site.phoneHref} className="font-bold underline">
            {site.phone}
          </a>
          .
        </p>
        <button
          type="button"
          className="font-semibold underline"
          onClick={() => setStatus('idle')}
        >
          Envoyer une autre demande
        </button>
      </div>
    )
  }

  return (
    <form
      ref={formRef}
      method="POST"
      onSubmit={submit}
      aria-busy={status === 'pending'}
      className="rounded-3xl bg-white p-6 text-ink shadow-2xl sm:p-8"
    >
      <p hidden>
        <label>
          Ne pas remplir
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <h3 className="mb-1 text-2xl font-extrabold">Formulaire de contact</h3>
      <p className="mb-6 text-sm text-ink/60">
        Devis gratuit et sans engagement. Nous vous répondons sous 24h.
      </p>
      <fieldset disabled={status === 'pending'} className="grid gap-4">
        <legend className="sr-only">Votre demande de devis</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="devis-name" className="form-label">
              Nom *
            </label>
            <input
              id="devis-name"
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              className="form-input"
            />
          </div>
          <div>
            <label htmlFor="devis-phone" className="form-label">
              Numéro *
            </label>
            <input
              id="devis-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              maxLength={30}
              className="form-input"
            />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="devis-email" className="form-label">
              E-mail *
            </label>
            <input
              id="devis-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              className="form-input"
            />
          </div>
          <div>
            <label htmlFor="devis-city" className="form-label">
              Où (ville / adresse) *
            </label>
            <input
              id="devis-city"
              name="city"
              autoComplete="address-level2"
              required
              maxLength={100}
              className="form-input"
            />
          </div>
        </div>
        <div>
          <label htmlFor="devis-service" className="form-label">
            Type de problème *
          </label>
          <select
            id="devis-service"
            name="service"
            required
            defaultValue=""
            className="form-input"
          >
            <option value="" disabled>
              Choisissez…
            </option>
            {problemTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="devis-message" className="form-label">
            Message
          </label>
          <textarea
            id="devis-message"
            name="message"
            rows={4}
            maxLength={2000}
            placeholder="Ex. : bruits dans les combles depuis une semaine, traces dans la cuisine…"
            className="form-input"
          />
        </div>
        <button type="submit" className="btn-primary mt-2 w-full">
          {status === 'pending' ? 'Envoi en cours…' : 'Envoyer ma demande'}
        </button>
      </fieldset>
      {status === 'error' && (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">
          L’envoi n’a pas abouti. Vos informations sont conservées, réessayez
          ou appelez-nous au {site.phone}.
        </p>
      )}
      <p className="mt-4 text-xs text-ink/50">
        En soumettant ce formulaire, vous acceptez d’être contacté par{' '}
        {site.shortName}.
      </p>
    </form>
  )
}
