import { type Icon } from "@phosphor-icons/react"

type Props = {
  disabled?: boolean
  Icon: Icon
  label: string
  value: string | null
  onChange: (value: string | null) => void
  onClear?: () => void
}

export default function PrintJobDatePicker({
  disabled = false,
  Icon,
  label,
  value,
  onChange,
  onClear,
}: Props) {
  return (
    <div className="w-full min-w-0 flex flex-col gap-1.5">
      <div className="flex items-center gap-2">
        <Icon weight="duotone" className="text-md" />
        <p className="text-[13px]">{label}</p>

        {/* Fill default date (Undocumented) */}
        <button
          disabled={disabled}
          onClick={() => onChange("2023-01-01T12:00:00")}
          className="text-[12px] underline hover:text-foreground/75 rounded-full transition-all duration-200 cursor-pointer disabled:opacity-25 disabled:cursor-not-allowed"
        >
          Fill
        </button>

        {/* Clear date */}
        <button
          disabled={disabled}
          onClick={onClear}
          className="text-[12px] underline hover:text-foreground/75 rounded-full transition-all duration-200 cursor-pointer disabled:opacity-25 disabled:cursor-not-allowed"
        >
          Clear
        </button>
      </div>

      <input
        disabled={disabled}
        type="date"
        value={value?.slice(0, 10) ?? ""}
        onChange={(event) => onChange(event.target.value || null)}
        className="text-[14px] bg-foreground text-surface rounded-md px-3 py-1.5 disabled:opacity-25 disabled:cursor-not-allowed"
      />
    </div>
  )
}
