import {
  CaretCircleLeftIcon,
  CaretCircleRightIcon,
} from "@phosphor-icons/react"
import { useImageStore } from "../../stores/useImageStore"
import { useEffect } from "react"

export default function FileSelectorNavigation() {
  // Navigation
  const goToPreviousImage = useImageStore((state) => state.previousImage)
  const goToNextImage = useImageStore((state) => state.nextImage)

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        event.target instanceof HTMLSelectElement ||
        (event.target instanceof HTMLElement && event.target.isContentEditable)
      ) {
        return
      }

      if (event.key === "ArrowLeft") {
        goToPreviousImage()
      }

      if (event.key === "ArrowRight") {
        goToNextImage()
      }
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [goToPreviousImage, goToNextImage])

  return (
    <>
      {/* Previous */}
      <button
        onClick={goToPreviousImage}
        className="text-3xl text-foreground hover:text-foreground/75 transition-all duration-200 cursor-pointer"
      >
        <CaretCircleLeftIcon weight="fill" />
      </button>

      {/* Next */}
      <button
        onClick={goToNextImage}
        className="text-3xl text-foreground hover:text-foreground/75 transition-all duration-200 cursor-pointer"
      >
        <CaretCircleRightIcon weight="fill" />
      </button>
    </>
  )
}
