import { useMemo, useState, type FormEvent } from 'react'
import { cities, formats, inquiryEmail, inquiryMailto, type Scope } from '../data'

type FormState = {
  name: string
  email: string
  company: string
  city: string
  format: string
  brief: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

const emptyForm: FormState = {
  name: '',
  email: '',
  company: '',
  city: '',
  format: '',
  brief: '',
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {}
  if (!form.name.trim()) errors.name = 'Please enter your name.'
  if (!form.email.trim()) errors.email = 'Please enter a work email.'
  else if (!isEmail(form.email.trim())) errors.email = 'Please enter a valid work email.'
  if (!form.company.trim()) errors.company = 'Please enter your company.'
  if (!form.city) errors.city = 'Please choose a city.'
  if (!form.format) errors.format = 'Please choose a format.'
  if (!form.brief.trim()) errors.brief = 'Please add a short brief.'
  else if (form.brief.trim().length < 20) errors.brief = 'Please add a little more detail, at least 20 characters.'
  return errors
}

function buildMailto(form: FormState) {
  const body = [
    `Name: ${form.name.trim()}`,
    `Work email: ${form.email.trim()}`,
    `Company: ${form.company.trim()}`,
    `City: ${form.city}`,
    `Format: ${form.format}`,
    '',
    form.brief.trim(),
  ].join('\n')

  return `mailto:${inquiryEmail}?subject=${encodeURIComponent('Infinite Event Brief')}&body=${encodeURIComponent(body)}`
}

type InquireProps = {
  scope: Scope
  carriedBrief: string
}

export function Inquire({ scope, carriedBrief }: InquireProps) {
  const [form, setForm] = useState<FormState>(() =>
    carriedBrief
      ? { ...emptyForm, city: scope.city, format: scope.format, brief: carriedBrief }
      : emptyForm,
  )
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const preparedMailto = useMemo(() => buildMailto(form), [form])

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0]
      document.getElementById(first === 'brief' ? 'brief-notes' : first)?.focus()
      return
    }
    setSubmitted(true)
  }

  return (
    <section id="brief" className="border-t border-mint/15 bg-ink">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-[0.7rem] tracking-[0.28em] text-mint">BRIEF</p>
          <h2 className="mt-4 font-display text-4xl leading-[0.95] tracking-[-0.03em] text-paper sm:text-6xl">
            Have a room in mind?
          </h2>
          <p className="mt-6 max-w-md text-base leading-7 text-soft">
            Tell us who you want in the room and what you want them to walk away with. We handle curation, programming, production, and follow-up across Asia Pacific.
          </p>
          <p className="mt-6 text-sm text-mute">
            Or write directly:{' '}
            <a className="text-mint underline decoration-mint/40 underline-offset-4" href={inquiryMailto}>
              {inquiryEmail}
            </a>
          </p>
        </div>

        <div className="border border-mint/15 bg-panel p-5 sm:p-8">
          {submitted ? (
            <div className="flex min-h-[26rem] flex-col justify-center">
              <p className="text-[0.7rem] tracking-[0.24em] text-mint">BRIEF READY</p>
              <h3 className="mt-4 font-display text-4xl text-paper">Your brief is ready to send.</h3>
              <p className="mt-4 max-w-lg text-sm leading-7 text-soft">
                This page does not store submissions. Open the prepared email to send the brief, or write to the studio directly.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={preparedMailto}
                  className="inline-flex h-12 items-center justify-center bg-mint px-6 text-sm font-medium text-ink hover:bg-paper"
                >
                  Open email to send
                </a>
                <button
                  type="button"
                  className="inline-flex h-12 items-center justify-center border border-mint/30 px-6 text-sm text-paper hover:border-mint hover:text-mint"
                  onClick={() => {
                    setSubmitted(false)
                    setForm(emptyForm)
                    setErrors({})
                  }}
                >
                  Write another brief
                </button>
              </div>
            </div>
          ) : (
            <form className="space-y-5" onSubmit={onSubmit} noValidate>
              <Field id="name" label="Name" value={form.name} error={errors.name} autoComplete="name" onChange={(value) => update('name', value)} />
              <Field id="email" label="Work email" type="email" value={form.email} error={errors.email} autoComplete="email" onChange={(value) => update('email', value)} />
              <Field id="company" label="Company" value={form.company} error={errors.company} autoComplete="organization" onChange={(value) => update('company', value)} />
              <div className="grid gap-5 sm:grid-cols-2">
                <SelectField id="city" label="City" value={form.city} error={errors.city} options={cities} onChange={(value) => update('city', value)} />
                <SelectField
                  id="format"
                  label="Format"
                  value={form.format}
                  error={errors.format}
                  options={formats.map((item) => item.id)}
                  onChange={(value) => update('format', value)}
                />
              </div>
              <div>
                <label htmlFor="brief-notes" className="block text-sm text-soft">
                  Brief and audience notes
                </label>
                <textarea
                  id="brief-notes"
                  name="brief"
                  rows={8}
                  value={form.brief}
                  onChange={(event) => update('brief', event.target.value)}
                  aria-invalid={Boolean(errors.brief)}
                  aria-describedby={errors.brief ? 'brief-error' : undefined}
                  className="mt-2 w-full border border-mint/15 bg-ink px-4 py-3 text-sm leading-6 text-paper outline-none focus:border-mint/50"
                />
                {errors.brief ? (
                  <p id="brief-error" className="mt-2 text-sm text-[#e7b2a8]">
                    {errors.brief}
                  </p>
                ) : null}
              </div>
              <button type="submit" className="inline-flex h-12 items-center bg-mint px-6 text-sm font-medium text-ink hover:bg-paper">
                Prepare brief
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

type FieldProps = {
  id: keyof FormState
  label: string
  value: string
  error?: string
  type?: string
  autoComplete?: string
  onChange: (value: string) => void
}

function Field({ id, label, value, error, type = 'text', autoComplete, onChange }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-soft">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="mt-2 h-12 w-full border border-mint/15 bg-ink px-4 text-sm text-paper outline-none focus:border-mint/50"
      />
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-[#e7b2a8]">
          {error}
        </p>
      ) : null}
    </div>
  )
}

type SelectFieldProps = {
  id: keyof FormState
  label: string
  value: string
  error?: string
  options: readonly string[]
  onChange: (value: string) => void
}

function SelectField({ id, label, value, error, options, onChange }: SelectFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-soft">
        {label}
      </label>
      <select
        id={id}
        name={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="mt-2 h-12 w-full border border-mint/15 bg-ink px-4 text-sm text-paper outline-none focus:border-mint/50"
      >
        <option value="">Select</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-[#e7b2a8]">
          {error}
        </p>
      ) : null}
    </div>
  )
}
