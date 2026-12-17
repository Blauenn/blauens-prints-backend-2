import type { Icon } from "@phosphor-icons/react"

type Option = {
  label?: string
  value: string | number
}

type Props = {
  disabled?: boolean
  Icon: Icon
  label: string
  options: Option[]
  value: string | number
  onChange: (value: string) => void
}

export default function PrintJobSelect({
  disabled = false,
  Icon,
  label,
  options,
  value,
  onChange,
}: Props) {
  return (
    <div className="w-full min-w-0 flex flex-col gap-1.5">
      <div className="flex items-center gap-2">
        <Icon className="text-md" />
        <p className="text-[13px]">{label}</p>
      </div>

      <select
        disabled={disabled}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="text-[14px] bg-foreground text-surface rounded-md px-3 py-1.5 disabled:opacity-25 disabled:cursor-not-allowed"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label || option.value}
          </option>
        ))}
      </select>
    </div>
  )
}
