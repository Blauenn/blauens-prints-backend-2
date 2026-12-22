import { createFileRoute } from "@tanstack/react-router"
import UpdateImagesList from "./components/ImagesList/UpdateImagesList"
import UpdateImageInfo from "./components/ImageInfo/UpdateImageInfo"

export const Route = createFileRoute("/images/update/")({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="flex">
      <div className="basis-[20%]">
        <UpdateImagesList />
      </div>

      <div className="flex-1">
        <UpdateImageInfo />
      </div>
    </div>
  )
}
