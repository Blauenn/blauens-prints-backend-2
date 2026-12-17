import { useState } from "react"
import {
  CheckCircleIcon,
  FacebookLogoIcon,
  InstagramLogoIcon,
  XCircleIcon,
  type Icon,
} from "@phosphor-icons/react"
import { createPersonFn } from "#/data/create/people/people.function"
import type { People } from "#/types/People"
import { useQueryClient } from "@tanstack/react-query"

type Props = {
  Icon: Icon
  label: string
  defaultValue?: string
  validateValue: (value: string) => boolean
  isEditing?: boolean
  onDismiss?: () => void
}

export default function PeopleAddButton({
  Icon,
  label,
  validateValue,
  defaultValue = "",
  isEditing = false,
  onDismiss,
}: Props) {
  const queryClient = useQueryClient()

  const [isAdding, setIsAdding] = useState(isEditing)

  // QoL
  // Determine whether if the default value is Facebook or Instagram
  let isInstagram = !/^[A-Z]/.test(defaultValue)
  if (defaultValue.includes(" ")) {
    isInstagram = false
  }
  const [isAddingInstagram, setIsAddingInstagram] = useState(isInstagram)

  const [addingValue, setAddingValue] = useState(defaultValue)

  async function onConfirm() {
    if (!validateValue(addingValue)) return

    try {
      const person = await createPersonFn({
        data: {
          value: addingValue,
          isInstagram: isAddingInstagram,
        },
      })

      queryClient.setQueryData<People[]>(["people"], (old = []) => [
        ...old,
        person,
      ])

      setAddingValue("")
      setIsAdding(false)
    } catch (error) {
      console.error("Failed to create person:", error)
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

  function togglePlatform() {
    const nextValue = !isAddingInstagram

    setIsAddingInstagram(nextValue)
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

        {/* Facebook/Instagram toggle */}
        <button
          type="button"
          onClick={togglePlatform}
          className={`text-lg hover:opacity-75 transition-all duration-200 cursor-pointer ${
            isAddingInstagram ? "text-pink-400" : "text-blue-400"
          }`}
        >
          {isAddingInstagram ? (
            <InstagramLogoIcon weight="duotone" />
          ) : (
            <FacebookLogoIcon weight="duotone" />
          )}
        </button>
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
