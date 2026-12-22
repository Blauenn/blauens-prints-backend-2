import { XCircleIcon } from "@phosphor-icons/react"
import { useUpdateSearchStore } from "../../stores/useUpdateSearchStore"

export default function UpdateImageSearchField() {
  const searchQuery = useUpdateSearchStore((state) => state.searchQuery)
  const setSearchQuery = useUpdateSearchStore((state) => state.setSearchQuery)

  return (
    <div className="text-md bg-foreground text-surface rounded-md flex items-center justify-between gap-4 px-3 py-1.5">
      <input
        onChange={(event) => {
          setSearchQuery(event.target.value)
        }}
        value={searchQuery}
        placeholder="Search images..."
        className="w-full outline-none"
      />

      {/* Clear button */}
      {searchQuery && (
        <button
          onClick={() => setSearchQuery("")}
          className="opacity-80 hover:opacity-100 transition-all duration-200 cursor-pointer"
        >
          <XCircleIcon weight="fill" className="text-lg" />
        </button>
      )}
    </div>
  )
}
