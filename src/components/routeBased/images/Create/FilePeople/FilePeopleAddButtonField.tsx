import type { ImportedImageData } from "#/types/Image"
import {
  CheckCircleIcon,
  FacebookLogoIcon,
  InstagramLogoIcon,
  XCircleIcon,
} from "@phosphor-icons/react"
import React, { useEffect, useState, type SetStateAction } from "react"
import { addPerson, people } from "#/data/people"
import type { People } from "#/types/People"

type Props = {
  setImages: React.Dispatch<SetStateAction<ImportedImageData[]>>
  selectedIndex: number
  setPeople: React.Dispatch<SetStateAction<People[]>>
  setAddingPerson: React.Dispatch<SetStateAction<boolean>>
  defaultValue: string
  unresolvedPeople?: string[]
}

export default function FilePeopleAddButtonField({
  setImages,
  selectedIndex,
  setPeople,
  setAddingPerson,
  defaultValue,
  unresolvedPeople,
}: Props) {
  const [isInstagram, setIsInstagram] = useState(false)
  const [addingPersonValue, setAddingPersonValue] = useState(defaultValue)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    // If the name contains A-Z or a space, it's most likely a Facebook name.
    setIsInstagram(!/[A-Zก-ฮ ]/.test(defaultValue))
  }, [defaultValue])

  function handleCancel() {
    if (isSubmitting) return

    if (unresolvedPeople) {
      setImages((current) =>
        current.map((image, index) =>
          index === selectedIndex
            ? {
                ...image,
                unresolvedPeople: image.unresolvedPeople.filter(
                  (person) => person !== defaultValue,
                ),
              }
            : image,
        ),
      )
    } else {
      setAddingPerson(false)
    }
  }

  async function handleAddPerson() {
    const value = addingPersonValue.trim()

    if (!value || isSubmitting) return

    setIsSubmitting(true)

    try {
      const person = await addPerson({
        value,
        addingInstagram: isInstagram,
      })

      setPeople([...people])

      setImages((current) =>
        current.map((image, index) => {
          if (index !== selectedIndex) return image

          const alreadySelected = image.people.some(
            (selected) => selected.id === person.id,
          )

          return {
            ...image,
            people: alreadySelected ? image.people : [...image.people, person],
            unresolvedPeople: image.unresolvedPeople.filter(
              (name) => name.trim().toLowerCase() !== value.toLowerCase(),
            ),
          }
        }),
      )

      setAddingPerson(false)
    } catch (error) {
      console.error("Failed to add person:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        handleAddPerson()
      }}
      className={`flex items-center gap-4 rounded-md border bg-foreground px-3 py-1.5 text-surface ${
        isSubmitting
          ? "border-gray-200"
          : isInstagram
            ? "border-pink-400"
            : "border-blue-400"
      }`}
    >
      <div className="flex items-center gap-1.5">
        <button type="button" disabled={isSubmitting} onClick={handleCancel}>
          <XCircleIcon
            className="cursor-pointer text-xl opacity-50 transition-all duration-200 hover:text-red-400 hover:opacity-100"
            weight="duotone"
          />
        </button>

        <button
          type="submit"
          disabled={isSubmitting || !addingPersonValue.trim()}
        >
          <CheckCircleIcon
            className="cursor-pointer text-xl opacity-50 transition-all duration-200 hover:text-green-600 hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-25"
            weight="duotone"
          />
        </button>
      </div>

      <input
        autoFocus={!unresolvedPeople}
        type="text"
        placeholder="Adding person..."
        value={addingPersonValue}
        disabled={isSubmitting}
        onChange={(event) => setAddingPersonValue(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") handleCancel()
        }}
        className="min-w-0 flex-1 text-[14px] outline-none"
      />

      {isInstagram ? (
        <InstagramLogoIcon
          weight="duotone"
          onClick={() => !isSubmitting && setIsInstagram(false)}
          className="cursor-pointer text-xl text-pink-400 transition-all duration-200 hover:text-pink-400/75"
        />
      ) : (
        <FacebookLogoIcon
          size={22}
          weight="duotone"
          onClick={() => !isSubmitting && setIsInstagram(true)}
          className="cursor-pointer text-blue-400 opacity-90 transition-all duration-200 hover:text-blue-400/75"
        />
      )}
    </form>
  )
}
