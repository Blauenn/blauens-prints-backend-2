import { useEffect } from "react"
import { useImageStore } from "../stores/useImageStore"

export function useImageNavigation() {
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
}
