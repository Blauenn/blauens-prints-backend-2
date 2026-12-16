import type { Icon } from "@phosphor-icons/react"

type Props = {
  Icon: Icon
  iconClassName?: string
  label: string
  value: string
  className?: string
}

export default function InformationLine({
  Icon,
  iconClassName,
  label,
  value,
  className,
}: Props) {
  return (
    <div className={`${className} flex justify-between font-semibold gap-4`}>
      <div className="flex items-center gap-3 opacity-50">
        <Icon weight="duotone" className={`${iconClassName} text-xl`} />
        <p className="text-sm">{label}</p>
      </div>
      <p className="text-sm text-end opacity-80">{value}</p>
    </div>
  )
}
