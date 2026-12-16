import type { Icon } from "@phosphor-icons/react"

type Props = {
  Icon: Icon
  label: string
  onClick: () => void
}

export default function DateAdjustButton({ Icon, label, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex-1 bg-foreground hover:bg-foreground/75 text-surface rounded-md flex items-center justify-center gap-3 px-3 py-2.5 transition-all duration-200 cursor-pointer"
    >
      <Icon weight="bold" className="text-2xl" />
      <p className="text-lg font-semibold">{label}</p>
    </button>
  )
}
