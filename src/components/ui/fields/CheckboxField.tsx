import { CheckIcon } from "@phosphor-icons/react"

type Props = {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
  className?: string
}

export default function CheckboxField({
  label,
  checked,
  onChange,
  disabled = false,
  className = "",
}: Props) {
  return (
    <label
      className={`flex items-center gap-3 cursor-pointer select-none
        ${disabled ? "opacity-25 pointer-events-none" : ""}
        ${className}`}
    >
      <button
        type="button"
        role="checkbox"
        onClick={() => onChange(!checked)}
        className={`size-5 flex items-center justify-center rounded-md
    transition-all duration-200 cursor-pointer
    ${checked ? "bg-primary text-foreground" : "bg-foreground/25 text-transparent"}
  `}
      >
        <CheckIcon weight="bold" size={14} />
      </button>
      {label}
    </label>
  )
}
