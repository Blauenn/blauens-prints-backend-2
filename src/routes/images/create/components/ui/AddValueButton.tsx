import { useState } from "react"
import type { Icon } from "@phosphor-icons/react"
import { XCircleIcon, CheckCircleIcon } from "@phosphor-icons/react"

type Props = {
  Icon: Icon
  label: string
  onAddValue: (value: string) => void
  validateValue: (value: string) => boolean
  isEditing?: boolean
  onDismiss?: () => void
}

export default function AddValueButton({
  Icon,
  label,
  onAddValue,
  validateValue,
  isEditing = false,
  onDismiss,
}: Props) {
  const [isAdding, setIsAdding] = useState(isEditing)
  const [addingValue, setAddingValue] = useState("")

  function onConfirm() {
    if (validateValue(addingValue)) {
      onAddValue(addingValue)
      setAddingValue("")
      setIsAdding(false)
    }
  }

  function onCancel() {
    setAddingValue("")

    if (isEditing) {
      onDismiss?.()
      return
    }

    setIsAdding(false)
  }

  if (isAdding) {
    return (
      <div className="bg-foreground text-surface rounded-md flex items-center gap-4 px-3 py-1.5">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onCancel}
            className="text-lg opacity-80 hover:opacity-50 transition-all duration-200 cursor-pointer"
          >
            <XCircleIcon weight="duotone" />
          </button>

          <button
            type="button"
            disabled={!validateValue(addingValue)}
            onClick={onConfirm}
            className="text-lg opacity-80 hover:opacity-50 transition-all duration-200 cursor-pointer disabled:opacity-25 disabled:cursor-not-allowed"
          >
            <CheckCircleIcon weight="duotone" />
          </button>
        </div>

        <input
          autoFocus
          type="text"
          placeholder={`Enter ${label.toLowerCase()}...`}
          value={addingValue}
          onChange={(event) => setAddingValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") onConfirm()
            if (event.key === "Escape") onCancel()
          }}
          className="text-sm outline-none"
        />
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setIsAdding(true)}
      className="flex items-center gap-3 border border-foreground/50 hover:bg-foreground text-foreground hover:text-surface rounded-md self-stretch px-3 py-1.5 transition-all duration-200 cursor-pointer"
    >
      <Icon weight="fill" className="text-xl" />
      <p className="text-sm">Add {label.toLowerCase()}</p>
    </button>
  )
}
