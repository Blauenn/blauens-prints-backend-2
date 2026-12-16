import {
  ArrowCounterClockwiseIcon,
  BookBookmarkIcon,
  PlusCircleIcon,
} from "@phosphor-icons/react"
import { CreateSectionHeader } from "../ui/CreateSectionHeader"
import { useImageStore } from "../../stores/useImageStore"
import Keyword from "./Keyword"
import AddValueButton from "../ui/AddValueButton"

export default function Keywords() {
  // Image
  const selectedImage = useImageStore(
    (state) => state.images[state.selectedIndex!],
  )

  const addKeyword = useImageStore((state) => state.addKeyword)
  const resetKeywords = useImageStore((state) => state.resetKeywords)

  function validateKeyword(value: string) {
    return (
      value.trim() !== "" &&
      !selectedImage.newKeywords.some(
        (keyword) => keyword.toLowerCase() === value.trim().toLowerCase(),
      )
    )
  }

  return (
    <div className="bg-surface text-foreground rounded-md p-4">
      <div className="flex items-center justify-between mb-4">
        <CreateSectionHeader icon={BookBookmarkIcon} label="Keywords" />

        <button
          type="button"
          onClick={resetKeywords}
          className="text-foreground/80 hover:text-foreground/50 transition-all duration-200 cursor-pointer"
        >
          <ArrowCounterClockwiseIcon weight="bold" className="text-2xl" />
        </button>
      </div>

      <div className="bg-foreground/10 rounded-md flex flex-wrap gap-3 p-3">
        <AddValueButton
          Icon={PlusCircleIcon}
          label="Keyword"
          onAddValue={addKeyword}
          validateValue={validateKeyword}
        />

        {selectedImage.newKeywords.map((keyword, index) => (
          <Keyword key={index} keyword={keyword} />
        ))}
      </div>
    </div>
  )
}
