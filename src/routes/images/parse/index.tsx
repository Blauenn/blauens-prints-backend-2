import { useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import {
  ArrowCounterClockwiseIcon,
  ReadCvLogoIcon,
} from "@phosphor-icons/react"

import CreateNavbar from "../create/components/Navbar/CreateNavbar"
import { useImageStore } from "../create/stores/useImageStore"
import ImageTextAreaList from "./components/ImageTextAreaList"

export const Route = createFileRoute("/images/parse/")({
  component: RouteComponent,
})

function RouteComponent() {
  const images = useImageStore((state) => state.images)
  const imagesLength = images.length

  const [isParsed, setIsParsed] = useState(false)

  function handleParse() {
    setIsParsed(true)
  }

  return (
    <>
      <CreateNavbar />

      <div className="p-6">
        <div
          className={`${imagesLength > 0 ? "mt-60" : "mt-56"} flex flex-col gap-4`}
        >
          <div className="flex items-center gap-4 mb-2">
            <h1 className="text-2xl font-semibold">Image to text parser</h1>
          </div>

          {/* Parse button */}
          <button
            onClick={handleParse}
            disabled={images.length === 0}
            className="flex items-center gap-3 bg-primary hover:bg-primary/75 text-foreground rounded-md px-4 py-2 transition-all duration-200 cursor-pointer disabled:opacity-25 disabled:cursor-not-allowed mb-4 w-fit"
          >
            {!isParsed ? (
              <>
                <ReadCvLogoIcon weight="duotone" className="text-xl" />
                <p>Parse images</p>
              </>
            ) : (
              <>
                <ArrowCounterClockwiseIcon weight="bold" className="text-xl" />
                <p>Re-parse images</p>
              </>
            )}
          </button>

          <ImageTextAreaList isParsed={isParsed} />
        </div>
      </div>
    </>
  )
}
