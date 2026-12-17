import type { Icon } from "@phosphor-icons/react"

type Props = {
  disabled?: boolean
  Icon: Icon
  label: string
  value: string
  onChange: (value: string) => void
}

export default function ImageInfoField({
  disabled = false,
  Icon,
  label,
  value,
  onChange,
}: Props) {
  return (
    <div className="w-full flex flex-col items-start gap-1.5">
      <div className="flex items-center gap-2.5">
        <Icon weight="duotone" className="text-md mb-0.5" />
        <p className="text-[13px]">{label}</p>
      </div>

      <input
        disabled={disabled}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full text-[13px] bg-foreground text-surface rounded-md px-2.5 py-1 disabled:opacity-35 disabled:cursor-not-allowed"
      />
    </div>
  )
}
