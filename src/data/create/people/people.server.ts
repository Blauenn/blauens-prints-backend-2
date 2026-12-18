import { db } from "#/db"
import { asc, eq, sql } from "drizzle-orm"
import { people, people as peopleTable } from "../../../../drizzle/schema"
import type { UpdatePersonData } from "#/types/People"

// Select
export async function getPeopleForImageImport() {
  return db
    .select({
      id: peopleTable.id,
      facebook: peopleTable.facebook,
      facebookHandle: peopleTable.facebookHandle,
      instagram: peopleTable.instagram,
    })
    .from(peopleTable)
    .orderBy(
      asc(sql`coalesce(${peopleTable.facebook}, ${peopleTable.instagram})`),
    )
}

// Insert
export async function createPerson(value: string, isInstagram: boolean) {
  const [person] = await db
    .insert(peopleTable)
    .values({
      facebook: isInstagram ? null : value,
      instagram: isInstagram ? value : null,
    })
    .returning({
      id: peopleTable.id,
      facebook: peopleTable.facebook,
      facebookHandle: peopleTable.facebookHandle,
      instagram: peopleTable.instagram,
    })

  return person
}

// Update
export async function updatePerson(data: UpdatePersonData) {
  const { id, ...fields } = data

  // Remove fields that weren't provided
  const updates = Object.fromEntries(
    Object.entries(fields).filter(([, value]) => value !== undefined),
  )

  // Nothing to update
  if (Object.keys(updates).length === 0) {
    return
  }

  await db.update(people).set(updates).where(eq(people.id, id))
}
