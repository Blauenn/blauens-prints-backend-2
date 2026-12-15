import { createFileRoute } from "@tanstack/react-router"
import FileSelector from "./add/components/FileSelector/FileSelector"
import FileSelectorNavigation from "./add/components/FileSelector/FileSelectorNavigation"
import { useImageStore } from "./add/stores/useImageStore"

export const Route = createFileRoute("/images/add")({
  component: RouteComponent,
})

function RouteComponent() {
  const imagesLength = useImageStore((state) => state.images.length)

  return (
    <nav className="w-full bg-surface text-foreground p-4">
      <div className="flex items-center justify-between pt-1 pb-4">
        {/* Header */}
        <h1 className="text-2xl font-semibold">Blauens Prints</h1>

        {/* Navigation */}
        {imagesLength > 0 && (
          <div className="flex items-center gap-3">
            <FileSelectorNavigation />
          </div>
        )}
      </div>

      <div className="min-w-0">
        <FileSelector />
      </div>
    </nav>
  )
}
