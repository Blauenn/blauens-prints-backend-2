import {
  ArrowFatLeftIcon,
  ArrowFatRightIcon,
  AtIcon,
  FacebookLogoIcon,
  InstagramLogoIcon,
  XCircleIcon,
} from "@phosphor-icons/react"
import { useImageStore } from "../../stores/useImageStore"
import type { People } from "#/types/People"
import PersonInfoField from "./PersonInfoField"
import { useEffect, useState } from "react"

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
      <div className="flex items-center gap-3 mb-5">
        <button
          onClick={handleClear}
          className="text-xl text-foreground/80 hover:text-foreground/50 transition-all duration-200 cursor-pointer"
        >
          <XCircleIcon weight="fill" />
        </button>

        <p className="text-md font-semibold opacity-80">Person information</p>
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
        type="button"
        className="text-sm bg-foreground hover:bg-foreground/75 text-surface rounded-md px-4 py-1.5 transition-all duration-200 cursor-pointer"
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
          <ArrowFatLeftIcon weight="fill" className="text-3xl" />
        ) : (
          <ArrowFatRightIcon weight="fill" className="text-3xl" />
        )}
      </button>
    </div>
  )
}
