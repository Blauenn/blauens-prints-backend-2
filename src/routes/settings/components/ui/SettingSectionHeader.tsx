import type { Icon } from "@phosphor-icons/react"

type Props = {
  Icon: Icon
  label: string
  description?: string
  className?: string
}

export default function SettingSectionHeader({
  Icon,
  label,
  description,
  className,
}: Props) {
  return (
    <div className={`${className} flex flex-col gap-1`}>
      <div className="flex items-center gap-3 mb-1">
        <Icon weight="bold" className="text-xl" />
        <p className="text-lg">{label}</p>
      </div>
      {description && <p className="text-sm opacity-50">{description}</p>}
    </div>
  )
}
