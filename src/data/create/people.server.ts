import { db } from "#/db"
import { people as peopleTable } from "../../../drizzle/schema"

export async function getPeopleForImageImport() {
  return db
    .select({
      id: peopleTable.id,
      facebook: peopleTable.facebook,
      facebookHandle: peopleTable.facebookHandle,
      instagram: peopleTable.instagram,
    })
    .from(peopleTable)
}
