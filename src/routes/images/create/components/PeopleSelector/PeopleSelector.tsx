import { usePeople } from "#/data/create/people/usePeople"
import {
  MagnifyingGlassIcon,
  PlusCircleIcon,
  XCircleIcon,
} from "@phosphor-icons/react"
import { useImageStore } from "../../stores/useImageStore"
import { useEffect, useState } from "react"
import PersonInfo from "./PersonInfo"
import Person from "./Person"
import PeopleAddButton from "./PeopleAddButton"

export default function PeopleSelector() {
  // Image
  const selectedImage = useImageStore((state) =>
    state.selectedIndex !== null ? state.images[state.selectedIndex] : null,
  )
  const removeUnresolvedPerson = useImageStore(
    (state) => state.removeUnresolvedPerson,
  )

  // People
  const { data: people = [] } = usePeople()
  const resolveSelectedPeople = useImageStore(
    (state) => state.resolveSelectedPeople,
  )

  useEffect(() => {
    if (people.length > 0) {
      resolveSelectedPeople(people)
    }
  }, [people, resolveSelectedPeople])

  const [peopleSearch, setPeopleSearch] = useState("")
  const [selectedPersonId, setSelectedPersonId] = useState<number | null>(null)

  const clearSelectedPerson = () => {
    setSelectedPersonId(null)
  }

  const selectedPerson = people.find((person) => person.id === selectedPersonId)

  const filteredPeople = people.filter((person) => {
    const name = person.facebook || person.instagram || String(person.id)

    return (
      name.toLowerCase().includes(peopleSearch.toLowerCase()) ||
      selectedImage?.people.some(
        (selectedPerson) => selectedPerson.id === person.id,
      )
    )
  })

  // Sort selected people
  const peopleToDisplay = [...filteredPeople].sort((a, b) => {
    const aSelected = selectedImage?.people.some((person) => person.id === a.id)

    const bSelected = selectedImage?.people.some((person) => person.id === b.id)

    return Number(bSelected) - Number(aSelected)
  })

  return (
    <div className="w-full h-full min-h-0 bg-surface rounded-md flex flex-col p-4 overflow-hidden">
      {/* Search bar */}
      <div className="w-full bg-foreground rounded-md flex items-center gap-3 px-4 py-2 mb-4">
        <MagnifyingGlassIcon weight="bold" className="text-lg opacity-80" />

        <input
          value={peopleSearch}
          onChange={(event) => setPeopleSearch(event.target.value)}
          placeholder="Search people..."
          className="w-full outline-none"
        />

        <button
          onClick={() => setPeopleSearch("")}
          className="text-xl opacity-80 hover:opacity-50 transition-all duration-200 cursor-pointer"
        >
          <XCircleIcon weight="fill" />
        </button>
      </div>

      <div
        className={`min-h-0 flex-1 ${
          selectedImage && selectedPerson
            ? "grid grid-cols-[30fr_70fr]"
            : "flex"
        } gap-4`}
      >
        {/* Person info */}
        {selectedImage && selectedPerson && (
          <PersonInfo
            selectedPerson={selectedPerson}
            clearSelectedPerson={clearSelectedPerson}
          />
        )}

        {/* Person list */}
        <div className="min-w-0 min-h-0 flex-1 bg-foreground/10 rounded-md overflow-scroll flex flex-wrap items-start content-start gap-2 p-2">
          {/* Add person button */}
          <PeopleAddButton
            Icon={PlusCircleIcon}
            label="Person"
            validateValue={(value) => value.trim().length > 0}
            onDismiss={() => {}}
          />

          {/* Person that's parsed from description but does not yet exist on DB */}
          {selectedImage!.unresolvedPeople.map((person) => (
            <PeopleAddButton
              key={person}
              Icon={PlusCircleIcon}
              label="Person"
              defaultValue={person}
              isEditing
              validateValue={(value) => value.trim().length > 0}
              onDismiss={() => {
                removeUnresolvedPerson(person)
              }}
            />
          ))}

          {/* All person */}
          {peopleToDisplay.map((person) => {
            const isSelected = selectedImage?.people.some(
              (selectedPerson) => selectedPerson.id === person.id,
            )

            return (
              <Person
                key={person.id}
                person={person}
                isSelected={!!isSelected}
                isActive={selectedPerson?.id === person.id}
                onClick={() => setSelectedPersonId(person.id)}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}
