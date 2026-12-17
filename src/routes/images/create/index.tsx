import { createFileRoute } from "@tanstack/react-router"
import { useImageStore } from "./stores/useImageStore"
import ImageInfo from "./components/ImageInfo/ImageInfo"
import CreateNavbar from "./components/Navbar/CreateNavbar"

export const Route = createFileRoute("/images/create/")({
  component: RouteComponent,
})

function RouteComponent() {
  // Images
  const selectedIndex = useImageStore((state) => state.selectedIndex)
  const imagesLength = useImageStore((state) => state.images.length)

  return (
    <>
      {/* Top navbar/file selector */}
      <CreateNavbar />

      <div className="p-6">
        <div className="mt-56">
          {selectedIndex != null && imagesLength > 0 && <ImageInfo />}
        </div>
      </div>
    </>
  )
}
