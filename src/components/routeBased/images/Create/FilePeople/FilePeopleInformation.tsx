import {
  ArrowFatDownIcon,
  ArrowFatUpIcon,
  AtIcon,
  CheckCircleIcon,
  FacebookLogoIcon,
  InstagramLogoIcon,
  PencilIcon,
  PencilSlashIcon,
  XCircleIcon,
} from "@phosphor-icons/react"
import React, { useState, type SetStateAction } from "react"
import type { People } from "#/types/People"
import { updatePerson } from "#/data/people"
import type { ImportedImageData } from "#/types/Image"
import InformationLine from "../InformationLine"

type Props = {
  selectedIndex: number
  setImages: React.Dispatch<React.SetStateAction<ImportedImageData[]>>
  selectedImage: ImportedImageData
  selectedPerson: People
  setSelectedPersonId: React.Dispatch<SetStateAction<number | null>>
  setPeople: React.Dispatch<SetStateAction<People[]>>
}

function getPersonDraft(person: People) {
  return {
    facebook: person.facebook ?? "",
    facebook_handle: person.facebookHandle ?? "",
    instagram: person.instagram ?? "",
  }
}

export default function FilePeopleInformation({
  selectedIndex,
  setImages,
  selectedImage,
  selectedPerson,
  setSelectedPersonId,
  setPeople,
}: Props) {
  const [isEditing, setIsEditing] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)

  const [personDraft, setPersonDraft] = useState(() =>
    getPersonDraft(selectedPerson),
  )

  const isPersonAdded = selectedImage.people.some(
    (person) => person.id === selectedPerson.id,
  )

  async function handleSavePerson() {
    if (isUpdating) return

    setIsUpdating(true)

    try {
      const updatedPerson = await updatePerson({
        id: selectedPerson.id,
        facebook: personDraft.facebook,
        facebookHandle: personDraft.facebook_handle,
        instagram: personDraft.instagram,
      })

      setPeople((currentPeople) =>
        currentPeople.map((person) =>
          person.id === updatedPerson.id ? updatedPerson : person,
        ),
      )

      setSelectedPersonId(updatedPerson.id)
      setPersonDraft(getPersonDraft(updatedPerson))
      setIsEditing(false)
    } catch (error) {
      console.error("Failed to update person:", error)
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <section className="relative flex h-full basis-2/5 flex-col gap-4 self-stretch rounded-md bg-surface p-4 text-foreground">
      <div className="flex items-center justify-between gap-4">
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => setSelectedPersonId(0)}
            aria-label="Close person information"
            className="cursor-pointer opacity-50 transition-all duration-100 hover:opacity-100"
          >
            <XCircleIcon size={26} weight="duotone" />
          </button>
        </div>

        <div className="flex gap-4">
          {isEditing ? (
            <>
              <button
                type="button"
                onClick={handleSavePerson}
                disabled={isUpdating}
                aria-label="Save person"
                className="cursor-pointer opacity-50 transition-all duration-100 hover:opacity-100 hover:text-green-400 disabled:cursor-not-allowed disabled:opacity-10"
              >
                <CheckCircleIcon size={26} weight="duotone" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setPersonDraft(getPersonDraft(selectedPerson))
                  setIsEditing(false)
                }}
                disabled={isUpdating}
                aria-label="Cancel editing"
                className="cursor-pointer text-yellow-400 transition-all duration-100 hover:text-red-400 disabled:cursor-not-allowed"
              >
                <PencilSlashIcon size={26} weight="duotone" />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                setPersonDraft(getPersonDraft(selectedPerson))
                setIsEditing(true)
              }}
              aria-label="Edit person"
              className="cursor-pointer opacity-50 transition-all duration-100 hover:opacity-100 hover:text-yellow-400"
            >
              <PencilIcon size={26} weight="duotone" />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <InformationLine label="Facebook" icon={FacebookLogoIcon}>
            {isEditing ? (
              <input
                value={personDraft.facebook}
                onChange={(event) =>
                  setPersonDraft((current) => ({
                    ...current,
                    facebook: event.target.value,
                  }))
                }
                className="border-b border-gray-400 text-end"
              />
            ) : selectedPerson.facebook ? (
              <p>{selectedPerson.facebook}</p>
            ) : (
              <em className="opacity-50">None</em>
            )}
          </InformationLine>

          <InformationLine label="Facebook handle" icon={AtIcon}>
            {isEditing ? (
              <input
                value={personDraft.facebook_handle}
                onChange={(event) =>
                  setPersonDraft((current) => ({
                    ...current,
                    facebook_handle: event.target.value,
                  }))
                }
                className="border-b border-gray-400 text-end"
              />
            ) : selectedPerson.facebookHandle ? (
              <p>{selectedPerson.facebookHandle}</p>
            ) : (
              <em className="opacity-50">None</em>
            )}
          </InformationLine>

          <InformationLine label="Instagram" icon={InstagramLogoIcon}>
            {isEditing ? (
              <input
                value={personDraft.instagram}
                onChange={(event) =>
                  setPersonDraft((current) => ({
                    ...current,
                    instagram: event.target.value,
                  }))
                }
                className="border-b border-gray-400 text-end"
              />
            ) : selectedPerson.instagram ? (
              <p>{selectedPerson.instagram}</p>
            ) : (
              <em className="opacity-50">None</em>
            )}
          </InformationLine>
        </div>

        <div>
          <em className="font-semibold opacity-50">
            TODO: Add an image related to this person. Show 1-3 images.
          </em>
        </div>
      </div>

      <button
        type="button"
        aria-label={
          isPersonAdded ? "Remove person from image" : "Add person to image"
        }
        onClick={() => {
          setImages((currentImages) =>
            currentImages.map((image, index) => {
              if (index !== selectedIndex) return image

              const alreadyAdded = image.people.some(
                (person) => person.id === selectedPerson.id,
              )

              return {
                ...image,
                people: alreadyAdded
                  ? image.people.filter(
                      (person) => person.id !== selectedPerson.id,
                    )
                  : [...image.people, selectedPerson],
              }
            }),
          )
        }}
        className="absolute bottom-4 right-4 z-10 flex cursor-pointer items-center justify-center rounded-full bg-foreground p-4 text-surface transition-all duration-200 hover:bg-foreground/75"
      >
        {isPersonAdded ? (
          <ArrowFatDownIcon weight="duotone" className="text-3xl" />
        ) : (
          <ArrowFatUpIcon weight="duotone" className="text-3xl" />
        )}
      </button>
    </section>
  )
}
