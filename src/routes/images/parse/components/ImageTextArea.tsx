import { CheckIcon, CopyIcon, LightningIcon } from "@phosphor-icons/react"
import { useState } from "react"
import { useImageStore } from "../../create/stores/useImageStore"

type Props = {
  index: number
  selected: boolean
  number: number
  description: string
  flash: boolean
  text: string
}

export default function ImageTextArea({
  index,
  selected,
  number,
  description,
  flash,
  text,
}: Props) {
  // Images
  const selectImage = useImageStore((state) => state.selectImage)

  const [isCopied, setIsCopied] = useState(false)

  async function handleCopy() {
    await navigator.clipboard.writeText(text)

    setIsCopied(true)
  }

  return (
    <div
      onClick={() => selectImage(index)}
      className={`${!selected && "opacity-75 hover:opacity-100"} bg-surface text-foreground rounded-md p-3 transition-all duration-200 cursor-pointer`}
    >
      <div className="flex items-center gap-4 justify-between p-1 mb-3">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          {flash && (
            <LightningIcon
              weight="duotone"
              className="text-lg text-yellow-400 shrink-0"
            />
          )}

          <h1 className="text-md font-semibold truncate">
            {number} - {description}
          </h1>
        </div>

        <button
          onClick={(event) => {
            event.stopPropagation()
            handleCopy()
          }}
          className={`
    flex items-center gap-2 shrink-0 rounded-md px-2 py-1
    transition-all duration-200 cursor-pointer
    ${
      isCopied
        ? "bg-foreground/80 hover:bg-foreground/50 text-surface"
        : "bg-primary hover:bg-primary/75 text-foreground"
    }
  `}
        >
          {isCopied ? (
            <CheckIcon weight="bold" />
          ) : (
            <CopyIcon weight="duotone" />
          )}

          <p className="text-sm">{isCopied ? "Copied" : "Copy"}</p>
        </button>
      </div>

      <textarea
        readOnly
        value={text}
        className="w-full min-h-52 bg-foreground text-surface border border-surface/25 rounded-md p-3 resize-y"
      />
    </div>
  )
}
