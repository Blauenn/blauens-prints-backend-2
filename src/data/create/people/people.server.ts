import { db } from "#/db"
import { asc, sql } from "drizzle-orm"
import { people as peopleTable } from "../../../../drizzle/schema"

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
