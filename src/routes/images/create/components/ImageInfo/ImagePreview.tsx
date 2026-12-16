import { ImageBrokenIcon } from "@phosphor-icons/react"
import { useImageStore } from "../../stores/useImageStore"

export default function ImagePreview() {
  const selectedImage = useImageStore((state) =>
    state.selectedIndex !== null ? state.images[state.selectedIndex] : null,
  )

  if (!selectedImage) {
    return (
      <div className="aspect-3/2 bg-surface rounded-md shadow-md p-3">
        <div className="w-full h-full bg-foreground/10 text-foreground ">
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 opacity-80">
            <ImageBrokenIcon className="text-4xl" />
            <p>No image available</p>
          </div>
        </div>
      </div>
    )
  }

  const { file } = selectedImage

  return (
    <img src={URL.createObjectURL(file)} className="rounded-md shadow-md" />
  )
}
