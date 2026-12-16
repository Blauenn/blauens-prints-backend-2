import {
  ArrowCounterClockwiseIcon,
  BookBookmarkIcon,
  PlusCircleIcon,
} from "@phosphor-icons/react"
import { CreateSectionHeader } from "../ui/CreateSectionHeader"
import { useImageStore } from "../../stores/useImageStore"
import KeywordItem from "./KeywordItem"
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
    <div className="w-full h-full min-h-0 bg-surface text-foreground rounded-md flex flex-col p-4 overflow-hidden">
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

      {/* Keyword list */}
      <div className="min-w-0 min-h-0 flex-1 bg-foreground/10 rounded-md overflow-y-auto flex flex-wrap items-start content-start gap-2 p-2">
        <AddValueButton
          Icon={PlusCircleIcon}
          label="Keyword"
          onAddValue={addKeyword}
          validateValue={validateKeyword}
        />

        {selectedImage.newKeywords.map((keyword, index) => (
          <KeywordItem key={index} keyword={keyword} />
        ))}
      </div>
    </div>
  )
}
