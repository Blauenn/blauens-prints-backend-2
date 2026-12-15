import { normalizePersonName } from "#/functions/strings"
import type { People } from "#/types/People"

export function resolvePeople(
  unresolvedPeople: string[],
  selectedPeople: People[],
  people: People[],
) {
  const remainingPeople = unresolvedPeople.filter((name) => {
    const normalizedName = normalizePersonName(name)

    const matchedPerson = people.find(
      (person) =>
        normalizePersonName(person.facebook ?? "") === normalizedName ||
        normalizePersonName(person.instagram ?? "") === normalizedName,
    )

    if (matchedPerson) {
      selectedPeople.push(matchedPerson)
      return false
    }

    return true
  })

  unresolvedPeople.splice(0, unresolvedPeople.length, ...remainingPeople)
}
