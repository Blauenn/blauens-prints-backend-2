import { useState } from "react"
import {
  CheckCircleIcon,
  PlusCircleIcon,
  XCircleIcon,
} from "@phosphor-icons/react"
import type { ImportedImageData } from "#/types/Image"

type Props = {
  setImages: React.Dispatch<React.SetStateAction<ImportedImageData[]>>
  selectedIndex: number
}

export default function FileKeywordAddButtonField({
  setImages,
  selectedIndex,
}: Props) {
  const [addingKeyword, setAddingKeyword] = useState(false)
  const [value, setValue] = useState("")

  function handleCancel() {
    setValue("")
    setAddingKeyword(false)
  }

  function handleAddKeyword() {
    const keyword = value.trim()

    if (!keyword) return

    setImages((current) =>
      current.map((image, index) =>
        index === selectedIndex
          ? {
              ...image,
              newKeywords: image.newKeywords.includes(keyword)
                ? image.newKeywords
                : [...image.newKeywords, keyword],
            }
          : image,
      ),
    )

    handleCancel()
  }

  return addingKeyword ? (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        handleAddKeyword()
      }}
      className="flex items-center gap-3 rounded-md bg-foreground px-3 py-1.5 text-surface"
    >
      <div className="flex gap-2">
        <button type="button" onClick={handleCancel}>
          <XCircleIcon
            className="cursor-pointer text-xl opacity-50 transition-all duration-200 hover:text-red-400 hover:opacity-100"
            weight="duotone"
          />
        </button>

        <button type="submit" disabled={!value.trim()}>
          <CheckCircleIcon
            className="cursor-pointer text-xl opacity-50 transition-all duration-200 hover:text-green-600 hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-25"
            weight="duotone"
          />
        </button>
      </div>

      <input
        autoFocus
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") handleCancel()
        }}
        placeholder="Adding keyword..."
        className="min-w-0 flex-1 text-[14px] outline-none"
      />
    </form>
  ) : (
    <button
      type="button"
      onClick={() => setAddingKeyword(true)}
      className="flex cursor-pointer flex-row items-center justify-start gap-2 rounded-md bg-foreground px-3 py-1.5 text-surface transition-all duration-200 hover:bg-foreground/75"
    >
      <PlusCircleIcon weight="duotone" className="text-xl" />
      <p className="text-[14px]">Add keyword</p>
    </button>
  )
}
