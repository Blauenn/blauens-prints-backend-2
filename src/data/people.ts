import {
  addPersonToDB,
  getPeopleFromDB,
  updatePersonOnDB,
} from "#/server/people";
import type {
  AddPersonToDBData,
  People,
  UpdatePersonData,
} from "#/types/People";

export const people: People[] = [];

// SELECT
export async function getPeople() {
  const result = await getPeopleFromDB();

  people.splice(0, people.length, ...result);
  people.sort((a, b) =>
    (a.facebook || a.instagram || "").localeCompare(
      b.facebook || b.instagram || "",
      undefined,
      { sensitivity: "base", numeric: true },
    ),
  );
}

// INSERT
export async function addPerson({ value, addingInstagram }: AddPersonToDBData) {
  const person = await addPersonToDB({
    data: {
      value,
      addingInstagram,
    },
  });

  people.push(person);

  return person;
}

export async function updatePerson(data: UpdatePersonData) {
  const updatedPerson = await updatePersonOnDB({
    data: {
      ...data,
      facebook: data.facebook || null,
      facebookHandle: data.facebookHandle || null,
      instagram: data.instagram || null,
    },
  });

  const index = people.findIndex((person) => person.id === updatedPerson.id);

  if (index !== -1) {
    people[index] = updatedPerson;
  }

  return updatedPerson;
}
