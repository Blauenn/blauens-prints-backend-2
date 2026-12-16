import { db } from "#/db"
import { printLabs } from "../../../../drizzle/schema"

export async function getPrintLabs() {
  return db
    .select({
      id: printLabs.id,
      name: printLabs.name,
    })
    .from(printLabs)
    .orderBy(printLabs.id)
}
