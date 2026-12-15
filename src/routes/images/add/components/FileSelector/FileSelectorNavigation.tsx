import {
  CaretCircleLeftIcon,
  CaretCircleRightIcon,
} from "@phosphor-icons/react"
import { useImageStore } from "../../stores/useImageStore"
import { useImageNavigation } from "../../hooks/useImageNavigation"
import { useEffect, useState } from "react"

export default function FileSelectorNavigation() {
  useImageNavigation()

  const imagesLength = useImageStore((state) => state.images.length)
  const goToPreviousImage = useImageStore((state) => state.previousImage)
  const goToNextImage = useImageStore((state) => state.nextImage)
  const selectImage = useImageStore((state) => state.selectImage)
  const selectedIndex = useImageStore((state) => state.selectedIndex)
  const images = useImageStore((state) => state.images)

  const [indexInput, setIndexInput] = useState("")

  // Sync the input when selection changes elsewhere
  useEffect(() => {
    setIndexInput(selectedIndex !== null ? String(selectedIndex + 1) : "")
  }, [selectedIndex])

  function handleIndexSubmit() {
    const index = Number(indexInput)

    if (!Number.isInteger(index) || index < 1 || index > images.length) {
      setIndexInput(selectedIndex !== null ? String(selectedIndex + 1) : "")
      return
    }

    selectImage(index - 1)
  }

  return (
    <>
      {/* Previous */}
      <button
        disabled={selectedIndex === 0}
        onClick={goToPreviousImage}
        className="text-3xl text-foreground hover:text-foreground/75 disabled:text-foreground/25 transition-all duration-200 cursor-pointer disabled:cursor-not-allowed"
      >
        <CaretCircleLeftIcon weight="fill" />
      </button>

      {/* Index */}
      <div className="self-stretch flex items-center gap-2">
        <input
          type="number"
          min={1}
          max={images.length}
          value={indexInput}
          onChange={(event) => setIndexInput(event.target.value)}
          onBlur={handleIndexSubmit}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              handleIndexSubmit()
              event.currentTarget.blur()
            }
          }}
          disabled={images.length === 0}
          className="w-12 self-stretch bg-foreground/25 text-foreground text-center rounded-md no-number-arrows"
        />

        <p className="opacity-75">of {imagesLength}</p>
      </div>

      {/* Next */}
      <button
        disabled={selectedIndex === imagesLength - 1}
        onClick={goToNextImage}
        className="text-3xl text-foreground hover:text-foreground/75 disabled:text-foreground/25 transition-all duration-200 cursor-pointer disabled:cursor-not-allowed"
      >
        <CaretCircleRightIcon weight="fill" />
      </button>
    </>
  )
}
