import { audiences, buildBrief, cities, formatForScope, formats, pillarFields, scales, type Scope } from '../data'

type ScopeProps = {
  scope: Scope
  onChange: (scope: Scope) => void
  onCarry: () => void
}

export function ScopeBuilder({ scope, onChange, onCarry }: ScopeProps) {
  const format = formatForScope(scope)
  const brief = buildBrief(scope)

  return (
    <section id="scope" className="border-t border-mint/15 bg-ink">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-[0.7rem] tracking-[0.28em] text-mint">SCOPE</p>
            <h2 className="mt-4 font-display text-4xl leading-[0.95] tracking-[-0.03em] text-paper sm:text-6xl">
              Design your event.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-mute">
            Choose the format, city, audience, and scale. The brief on the right updates as you go, and can be carried into the inquiry.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-8 border border-mint/15 p-5 sm:p-8">
            <ChoiceGroup
              label="Format"
              options={formats.map((item) => item.id)}
              value={scope.format}
              onSelect={(formatId) => onChange({ ...scope, format: formatId })}
            />
            <ChoiceGroup
              label="City"
              options={cities}
              value={scope.city}
              onSelect={(city) => onChange({ ...scope, city })}
            />
            <ChoiceGroup
              label="Audience"
              options={audiences}
              value={scope.audience}
              onSelect={(audience) => onChange({ ...scope, audience })}
            />
            <ChoiceGroup
              label="Scale"
              options={scales}
              value={scope.scale}
              onSelect={(scale) => onChange({ ...scope, scale })}
            />
          </div>

          <aside className="brief-sheet flex flex-col border border-mint/20 p-5 sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-mint/15 pb-4">
              <p className="text-[0.7rem] tracking-[0.24em] text-mint">LIVE BRIEF</p>
              <p className="text-xs text-mute">{scope.city}</p>
            </div>
            <h3 className="mt-6 font-display text-4xl leading-none text-paper">{format.title}</h3>
            <p className="mt-4 text-sm leading-6 text-soft">{format.line}</p>
            <dl className="mt-8 space-y-4 text-sm">
              <BriefRow label="Audience" value={scope.audience} />
              <BriefRow label="Scale" value={scope.scale} />
              {pillarFields.map((label) => (
                <BriefRow key={label} label={label} value={format.fields[label]} />
              ))}
            </dl>
            <pre className="mt-8 overflow-x-auto whitespace-pre-wrap border-t border-mint/15 pt-5 font-sans text-xs leading-5 text-mute">
              {brief}
            </pre>
            <button
              type="button"
              onClick={onCarry}
              className="mt-8 inline-flex h-12 items-center justify-center bg-mint px-5 text-sm font-medium text-ink transition-colors hover:bg-paper"
            >
              Carry this brief forward
            </button>
          </aside>
        </div>
      </div>
    </section>
  )
}

function BriefRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 border-t border-mint/10 pt-3 sm:grid-cols-[8.5rem_1fr]">
      <dt className="text-xs tracking-[0.14em] text-mint uppercase">{label}</dt>
      <dd className="text-soft">{value}</dd>
    </div>
  )
}

type ChoiceGroupProps<T extends string> = {
  label: string
  options: readonly T[]
  value: T
  onSelect: (value: T) => void
}

function ChoiceGroup<T extends string>({ label, options, value, onSelect }: ChoiceGroupProps<T>) {
  return (
    <fieldset>
      <legend className="text-[0.7rem] tracking-[0.22em] text-mint uppercase">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => {
          const selected = option === value
          return (
            <button
              key={option}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelect(option)}
              className={`min-h-11 border px-3.5 py-2 text-left text-sm transition-colors ${
                selected
                  ? 'border-mint bg-mint text-ink'
                  : 'border-mint/20 bg-transparent text-soft hover:border-mint/60 hover:text-paper'
              }`}
            >
              {option}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
