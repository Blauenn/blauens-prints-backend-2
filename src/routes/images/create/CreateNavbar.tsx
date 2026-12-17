import { CaretLeftIcon, TrashIcon } from "@phosphor-icons/react"
import { useImageStore } from "./stores/useImageStore"
import FileSelectorNavigation from "./components/FileSelector/FileSelectorNavigation"
import FileSelector from "./components/FileSelector/FileSelector"
import { Link } from "@tanstack/react-router"

export default function CreateNavbar() {
  // Images
  const image = useImageStore((state) => state.images[state.selectedIndex!])
  const imagesLength = useImageStore((state) => state.images.length)
  const removeImage = useImageStore((state) => state.removeImage)

  return (
    <nav className="fixed z-50 w-full bg-surface text-foreground p-4">
      <div className="flex items-center justify-between pt-1 pb-4">
        {/* Header */}
        <Link
          to="/"
          className="text-xl font-semibold hover:text-foreground/75 flex items-center gap-4 transition-all duration-200 cursor-pointer"
        >
          <CaretLeftIcon weight="bold" />
          <p>Return</p>
        </Link>

        {/* File selector navigation */}
        {imagesLength > 0 && (
          <div className="flex items-center gap-4">
            {/* Delete image button */}
            <button
              onClick={() => removeImage(image)}
              className="text-3xl hover:text-foreground/75 hover:text-red-400 transition-all duration-200 cursor-pointer"
            >
              <TrashIcon weight="duotone" />
            </button>

            <div className="flex items-center gap-3">
              <FileSelectorNavigation />
            </div>
          </div>
        )}
      </div>

      {/* File selector */}
      <div className="min-w-0">
        <FileSelector />
      </div>
    </nav>
  )
}
