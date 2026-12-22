import { createFileRoute } from "@tanstack/react-router"
import UpdateImagesList from "./components/ImagesList/UpdateImagesList"

export const Route = createFileRoute("/images/update/")({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <div className="w-[20%]">
        <UpdateImagesList />
      </div>
    </>
  )
}
