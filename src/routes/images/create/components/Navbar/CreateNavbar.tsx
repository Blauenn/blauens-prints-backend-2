import { BroomIcon, CaretLeftIcon, TrashIcon } from "@phosphor-icons/react"
import { Link } from "@tanstack/react-router"
import { useImageStore } from "../../stores/useImageStore"
import FileSelectorNavigation from "../FileSelector/FileSelectorNavigation"
import FileSelector from "../FileSelector/FileSelector"
import HoldToConfirm from "#/components/ui/HoldToConfirm"
import CategoryNumberSettingsButton from "../Categories/CategoryNumberSettingsButton"

export default function CreateNavbar() {
  // Images
  const image = useImageStore((state) => state.images[state.selectedIndex!])
  const imagesLength = useImageStore((state) => state.images.length)
  const removeImage = useImageStore((state) => state.removeImage)
  const clearImages = useImageStore((state) => state.clearImages)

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
        {imagesLength > 0 ? (
          <div className="flex items-center gap-4">
            {/* Clear images button */}
            <HoldToConfirm
              timeout={1000}
              onComplete={clearImages}
              className="hover:text-red-400 group"
            >
              <button className="text-2xl group-hover:text-red-400 transition-all duration-200 cursor-grab">
                <BroomIcon weight="duotone" />
              </button>
            </HoldToConfirm>

            {/* Delete image button */}
            <button
              onClick={() => removeImage(image)}
              className="text-3xl hover:text-red-400 transition-all duration-200 cursor-pointer"
            >
              <TrashIcon weight="duotone" />
            </button>

            <div className="flex items-center gap-3">
              <FileSelectorNavigation />
            </div>
          </div>
        ) : (
          <>
            {/* Category number settings */}
            <CategoryNumberSettingsButton />
          </>
        )}
      </div>

      {/* File selector */}
      <div className="min-w-0">
        <FileSelector />
      </div>
    </nav>
  )
}
