import { Categories } from "#/constants/categories"
import type { PrintSummary } from "#/data/update/prints.server"
import { HashIcon } from "@phosphor-icons/react"
import { useDbImageStore } from "../../stores/useDbImageStore"

type Props = {
  image: PrintSummary
}

export default function UpdateImage({ image }: Props) {
  // DB images
  const selectImage = useDbImageStore((state) => state.selectImage)
  const isSelected = useDbImageStore(
    (state) => state.selectedImageId === image.image.id,
  )

  return (
    <div
      onClick={() => {
        selectImage(image.image.id)
      }}
      className={`
    w-full rounded-md p-0.5 transition-all duration-200 cursor-pointer
    ${
      isSelected
        ? "bg-primary opacity-100"
        : "bg-foreground opacity-50 hover:bg-primary hover:opacity-100"
    }
  `}
    >
      <div className="w-full bg-surface rounded-md p-2 flex items-center gap-3">
        <div className="size-12 shrink-0 flex items-center justify-center">
          <img
            src={image.image.thumbnailUrl ?? image.image.imageUrl}
            alt={image.image.filename}
            className="max-w-full max-h-full object-contain rounded-md"
          />
        </div>

        <div className="flex-1 min-w-0 h-full flex flex-col items-start justify-start">
          {/* Image ID */}
          <div className="flex items-center gap-0.5">
            <HashIcon weight="bold" className="text-[11px] mb-[1.5px]" />
            <p className="text-[10px]">{image.image.id}</p>
          </div>

          {/* Category + number */}
          <p className="text-[14px] font-semibold truncate mb-2">
            {Categories[image.category.id - 1].name_short} -{" "}
            {image.image.number}
          </p>

          {/* Person names */}
          <div className="flex flex-wrap gap-2">
            {image.printJobs.map((printJob) => (
              <p className="text-[10px] bg-foreground text-primary rounded-md px-1.5 py-0.5">
                {printJob.person.facebook ?? printJob.person.instagram}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
