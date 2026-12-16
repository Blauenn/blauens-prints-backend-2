import { createFileRoute } from "@tanstack/react-router"
import FileSelector from "./create/components/FileSelector/FileSelector"
import FileSelectorNavigation from "./create/components/FileSelector/FileSelectorNavigation"
import { useImageStore } from "./create/stores/useImageStore"
import ImageInfo from "./create/components/ImageInfo/ImageInfo"

export const Route = createFileRoute("/images/add")({
  component: RouteComponent,
})

function RouteComponent() {
  const selectedIndex = useImageStore((state) => state.selectedIndex)
  const imagesLength = useImageStore((state) => state.images.length)

  return (
    <>
      <nav className="fixed z-50 w-full bg-surface text-foreground p-4">
        <div className="flex items-center justify-between pt-1 pb-4">
          {/* Header */}
          <h1 className="text-2xl font-semibold">Blauens Prints</h1>

          {/* File selector navigation */}
          {imagesLength > 0 && (
            <div className="flex items-center gap-3">
              <FileSelectorNavigation />
            </div>
          )}
        </div>

        {/* File selector */}
        <div className="min-w-0">
          <FileSelector />
        </div>
      </nav>

      <div className="p-6">
        <div className="mt-60">
          {selectedIndex != null && imagesLength > 0 && <ImageInfo />}
        </div>
      </div>
    </>
  )
}
