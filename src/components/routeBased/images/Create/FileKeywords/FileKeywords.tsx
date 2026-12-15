import { updateSelectedImage } from "#/functions/images"
import type { ImportedImageData } from "#/types/Image"
import {
  ArrowCounterClockwiseIcon,
  BookBookmarkIcon,
} from "@phosphor-icons/react"
import { CreateSectionHeader } from "../ui/CreateSectionHeader"
import FileKeywordAddButtonField from "./FileKeywordAddButtonField"

type Props = {
  selectedImage: ImportedImageData
  setImages: React.Dispatch<React.SetStateAction<ImportedImageData[]>>
  selectedIndex: number
  className?: string
}

function removeKeyword(
  keywordToRemove: string,
  setImages: React.Dispatch<React.SetStateAction<ImportedImageData[]>>,
  selectedIndex: number,
) {
  setImages((current) =>
    current.map((image, index) =>
      index === selectedIndex
        ? {
            ...image,
            newKeywords: image.newKeywords.filter(
              (keyword) => keyword !== keywordToRemove,
            ),
          }
        : image,
    ),
  )
}

export default function FileKeywords({
  selectedImage,
  setImages,
  selectedIndex,
  className,
}: Props) {
  function resetKeywords() {
    updateSelectedImage(
      "newKeywords",
      selectedImage.keywords,
      setImages,
      selectedIndex,
    )
  }

  return (
    <section
      className={`bg-surface text-foreground rounded-md p-4 flex flex-col ${className}`}
    >
      <div className="mb-4 flex items-center justify-between">
        <CreateSectionHeader icon={BookBookmarkIcon} label="Keywords" />

        <ArrowCounterClockwiseIcon
          onClick={resetKeywords}
          className="cursor-pointer text-2xl opacity-50 transition-all duration-100 hover:text-blue-400 hover:opacity-100"
        />
      </div>

      <div className="min-h-0 flex-1 overflow-y-scroll rounded-md bg-foreground/10 p-3">
        <div className="flex flex-wrap gap-2">
          <FileKeywordAddButtonField
            setImages={setImages}
            selectedIndex={selectedIndex}
          />

          {selectedImage.newKeywords.map((keyword) => (
            <div
              key={keyword}
              onClick={() => removeKeyword(keyword, setImages, selectedIndex)}
              className="cursor-pointer rounded-md bg-foreground px-3 py-1.5 text-surface transition-all duration-200 hover:bg-red-400 hover:italic"
            >
              <p className="text-[14px]">{keyword}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
