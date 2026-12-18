import {
  AtIcon,
  FacebookLogoIcon,
  InstagramLogoIcon,
  MinusCircleIcon,
  PlusCircleIcon,
  XCircleIcon,
} from "@phosphor-icons/react"
import { useImageStore } from "../../stores/useImageStore"
import type { People } from "#/types/People"
import PersonInfoField from "./PersonInfoField"
import { useEffect, useState } from "react"
import { updatePerson } from "#/data/create/people/people.function"

type Props = {
  selectedPerson: People
  clearSelectedPerson: () => void
}

export default function PersonInfo({
  selectedPerson,
  clearSelectedPerson,
}: Props) {
  // Image
  const selectedImage = useImageStore(
    (state) => state.images[state.selectedIndex!],
  )
  const togglePerson = useImageStore((state) => state.togglePerson)

  const [personDraft, setPersonDraft] = useState<People | null>(null)
  const [isUpdating, setIsUpdating] = useState(false)

  // Update
  async function onUpdate() {
    if (!personDraft) return

    const updates: Partial<People> = {}

    if (personDraft.facebook !== selectedPerson.facebook) {
      updates.facebook = personDraft.facebook
    }

    if (personDraft.facebookHandle !== selectedPerson.facebookHandle) {
      updates.facebookHandle = personDraft.facebookHandle
    }

    if (personDraft.instagram !== selectedPerson.instagram) {
      updates.instagram = personDraft.instagram
    }

    if (Object.keys(updates).length === 0) return

    try {
      setIsUpdating(true)

      await updatePerson({
        data: {
          id: selectedPerson.id,
          ...updates,
        },
      })
    } catch (error) {
      console.error("Failed to update person:", error)
    } finally {
      setIsUpdating(false)
    }
  }

  // Sync person draft based on the selected person
  useEffect(() => {
    setPersonDraft({ ...selectedPerson })
  }, [selectedPerson])

  const handleClear = () => {
    setPersonDraft(null)
    clearSelectedPerson()
  }

  return (
    <div className="relative min-w-0 flex-none bg-foreground/10 text-foreground rounded-md p-4">
      <div className="flex items-center justify-between gap-3 mb-6">
        {/* Person name */}
        <div className="flex items-center gap-2">
          {selectedPerson.facebook ? (
            <>
              <FacebookLogoIcon
                weight="fill"
                className="text-xl text-blue-400"
              />
              <p className="text-lg font-semibold text-blue-400">
                {selectedPerson.facebook}
              </p>
            </>
          ) : (
            <>
              <InstagramLogoIcon
                weight="fill"
                className="text-xl text-pink-400"
              />
              <p className="text-lg font-semibold text-pink-400">
                {selectedPerson.instagram}
              </p>
            </>
          )}
        </div>

        {/* Dismiss button */}
        <button
          onClick={handleClear}
          className="text-md text-foreground/80 hover:text-foreground/50 transition-all duration-200 cursor-pointer"
        >
          <XCircleIcon weight="fill" />
        </button>
      </div>

      <div className="flex flex-col gap-4 mb-6">
        {/* Facebook */}
        <PersonInfoField
          Icon={FacebookLogoIcon}
          label="Facebook"
          value={personDraft?.facebook ?? ""}
          onChange={(value) =>
            setPersonDraft((prev) =>
              prev ? { ...prev, facebook: value } : prev,
            )
          }
        />

        {/* Facebook handle */}
        <PersonInfoField
          Icon={AtIcon}
          weight="regular"
          label="Facebook handle"
          value={personDraft?.facebookHandle ?? ""}
          onChange={(value) =>
            setPersonDraft((prev) =>
              prev ? { ...prev, facebookHandle: value } : prev,
            )
          }
        />

        {/* Instagram */}
        <PersonInfoField
          Icon={InstagramLogoIcon}
          label="Instagram"
          value={personDraft?.instagram ?? ""}
          onChange={(value) =>
            setPersonDraft((prev) =>
              prev ? { ...prev, instagram: value } : prev,
            )
          }
        />
      </div>

      {/* Update button */}
      <button
        disabled={isUpdating}
        type="button"
        onClick={onUpdate}
        className="text-sm bg-foreground hover:bg-foreground/75 text-surface rounded-md px-4 py-1.5 transition-all duration-200 cursor-pointer disabled:bg-foreground/25 disabled:cursor-not-allowed"
      >
        Update
      </button>

      {/* Add or remove from list */}
      <button
        onClick={() => {
          if (!selectedPerson) return

          togglePerson(selectedPerson)
        }}
        className="absolute bottom-4 right-4 bg-foreground hover:bg-foreground/75 text-surface rounded-full p-4 transition-all duration-200 cursor-pointer"
      >
        {selectedImage.people.some(
          (person) => person.id === selectedPerson?.id,
        ) ? (
          <MinusCircleIcon weight="fill" className="text-3xl" />
        ) : (
          <PlusCircleIcon weight="fill" className="text-3xl" />
        )}
      </button>
    </div>
  )
}
