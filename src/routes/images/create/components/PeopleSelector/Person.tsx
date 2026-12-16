import type { People } from "#/types/People"

type Props = {
  person: People
  isSelected: boolean
  isActive: boolean
  onClick: () => void
}

export default function Person({
  person,
  isSelected,
  isActive,
  onClick,
}: Props) {
  return (
    <button
      onClick={onClick}
      className={`rounded-md flex items-center self-stretch gap-2 px-3 py-1.5 transition-all duration-200 cursor-pointer ${
        isSelected
          ? "bg-primary hover:bg-primary/75 text-white"
          : "bg-foreground hover:bg-highlight text-surface"
      } ${isActive ? "bg-highlight" : ""}`}
    >
      <p className="text-sm">{person.facebook || person.instagram}</p>
    </button>
  )
}
