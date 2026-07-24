type NameSwitchRowProps = {
  label: string
  hint: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export function NameSwitchRow({
  label,
  hint,
  checked,
  onChange,
}: NameSwitchRowProps) {
  return (
    <label className="switch-row">
      <span>
        <strong>{label}</strong>
        <small>{hint}</small>
      </span>

      <span className="switch-shell">
        <input
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          aria-label={label}
        />
        <span className="switch-ui" aria-hidden="true" />
      </span>
    </label>
  )
}
