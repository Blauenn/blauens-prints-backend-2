import { CaretDownIcon, CaretUpIcon } from "@phosphor-icons/react"
import { useImageStore } from "../../stores/useImageStore"

export default function CategoryNumber() {
  // Image
  const selectedImage = useImageStore(
    (state) => state.images[state.selectedIndex!],
  )
  const setNumber = useImageStore((state) => state.setNumber)

  return (
    <div className="bg-foreground/10 rounded-md flex items-center justify-between pl-6 pr-8 py-4">
      <div className="flex flex-col gap-2 translate-y-1">
        {/* Number add */}
        <button
          onClick={() => {
            setNumber(selectedImage.number + 1)
          }}
          className="text-foreground hover:text-foreground/40 transition-all duration-200 cursor-pointer"
        >
          <CaretUpIcon weight="duotone" className="text-4xl" />
        </button>

        {/* Number subtract */}
        <button
          onClick={() => {
            setNumber(selectedImage.number - 1)
          }}
          className="text-foreground hover:text-foreground/40 transition-all duration-200 cursor-pointer"
        >
          <CaretDownIcon weight="duotone" className="text-4xl -translate-y-2" />
        </button>
      </div>

      {/* Number */}
      <input
        type="number"
        value={selectedImage.number}
        onChange={(event) => setNumber(Number(event.target.value))}
        className="w-40 bg-transparent text-6xl font-black text-end tracking-widest outline-none no-number-arrows"
      />
    </div>
  )
}
