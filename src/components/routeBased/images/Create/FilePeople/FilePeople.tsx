import type { ImportedImageData } from "#/types/Image"
import type { People } from "#/types/People"
import { XCircleIcon } from "@phosphor-icons/react"
import type React from "react"
import { useState } from "react"
import FilePeopleInformation from "./FilePeopleInformation"
import FilePeopleAddButton from "./FilePeopleAddButton"

type Props = {
  selectedImage: ImportedImageData
  setImages: React.Dispatch<React.SetStateAction<ImportedImageData[]>>
  selectedIndex: number
  people: People[]
  setPeople: React.Dispatch<React.SetStateAction<People[]>>
  peopleSearch: string
  setPeopleSearch: React.Dispatch<React.SetStateAction<string>>
  className?: string
}

export default function FilePeople({
  selectedImage,
  setImages,
  selectedIndex,
  people,
  setPeople,
  peopleSearch,
  setPeopleSearch,
  className,
}: Props) {
  const [selectedPersonId, setSelectedPersonId] = useState<number | null>(null)
  const selectedPerson = people.find((person) => person.id === selectedPersonId)

  const filteredPeople = people
    .filter((person) => {
      const search = peopleSearch.toLowerCase()

      const name = (
        person.facebook ||
        person.facebookHandle ||
        person.instagram ||
        ""
      ).toLowerCase()

      const matchesSearch = name.includes(search)

      const isSelected = selectedImage.people.some(
        (selected) => selected.id === person.id,
      )

      return matchesSearch && !isSelected
    })
    .toSorted((a, b) => {
      const nameA = a.facebook || a.facebookHandle || a.instagram || ""
      const nameB = b.facebook || b.facebookHandle || b.instagram || ""

      return nameA.localeCompare(nameB)
    })

  return (
    <div className={`flex flex-row gap-4 ${className}`}>
      {selectedPerson && (
        <FilePeopleInformation
          selectedIndex={selectedIndex}
          setImages={setImages}
          selectedImage={selectedImage}
          selectedPerson={selectedPerson}
          setSelectedPersonId={setSelectedPersonId}
          setPeople={setPeople}
        />
      )}

      <section
        className={`${selectedPerson ? "basis-3/5" : "basis-full"} bg-surface text-foreground rounded-md p-4`}
      >
        <div className="flex gap-4">
          <div className="w-full flex flex-col justify-between">
            <div className="flex flex-col gap-4">
              <div
                className={`flex items-center gap-2 bg-foreground text-surface rounded-md px-4 py-2 ${className}`}
              >
                <input
                  placeholder="Search people..."
                  value={peopleSearch}
                  onChange={(event) => {
                    setPeopleSearch(event.target.value)
                  }}
                  className="flex-1 outline-none"
                />

                <button type="button" onClick={() => setPeopleSearch("")}>
                  <XCircleIcon
                    weight="fill"
                    className="text-xl opacity-80 hover:opacity-50 transition-all duration-200 cursor-pointer"
                  />
                </button>
              </div>

              <div className="max-h-64 overflow-y-scroll flex flex-wrap gap-2 bg-foreground/10 rounded-md p-3">
                <FilePeopleAddButton
                  setImages={setImages}
                  selectedIndex={selectedIndex}
                  setPeople={setPeople}
                  peopleSearch={peopleSearch}
                  unresolvedPeople={selectedImage.unresolvedPeople}
                />

                {selectedImage.people.map((person: People) => (
                  <div
                    key={person.id}
                    onClick={() => setSelectedPersonId(person.id)}
                    className="flex items-center justify-center bg-primary hover:bg-primary/75 text-foreground rounded-md px-3 py-1.5 transition-all duration-200 cursor-pointer"
                  >
                    <p className="text-[14px]">
                      {person.facebook || person.instagram}
                    </p>
                  </div>
                ))}

                {filteredPeople.map((person: People) => (
                  <div
                    key={person.id}
                    onClick={() => setSelectedPersonId(person.id)}
                    className="flex items-center justify-center bg-foreground hover:bg-foreground/75 text-surface rounded-md px-3 py-1.5 transition-all duration-200 cursor-pointer"
                  >
                    <p className="text-[14px]">
                      {person.facebook || person.instagram}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
