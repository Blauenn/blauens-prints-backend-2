import type { Icon } from "@phosphor-icons/react"

type Props = {
  Icon: Icon
  label: string
  weight?: "thin" | "light" | "regular" | "bold" | "fill" | "duotone"
  value: string
  onChange: (value: string) => void
}

export default function PersonInfoField({
  Icon,
  label,
  weight = "duotone",
  value,
  onChange,
}: Props) {
  return (
    <div className="flex flex-col items-start gap-1.5">
      <div className="flex items-center gap-2.5">
        <Icon weight={weight} className="text-md mb-0.5" />
        <p className="text-[13px]">{label}</p>
      </div>

      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full text-[13px] bg-foreground text-surface rounded-md px-2.5 py-1"
      />
    </div>
  )
}
