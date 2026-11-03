import { createServerFn } from "@tanstack/react-start";
import { db } from "#/db";
import { people as peopleTable } from "../../drizzle/schema";
import type { AddPersonToDBData, UpdatePersonData } from "#/types/People";
import { eq } from "drizzle-orm";

// SELECT
export const getPeopleFromDB = createServerFn({
  method: "GET",
}).handler(async () => {
  return await db.select().from(peopleTable);
});

// INSERT
export const addPersonToDB = createServerFn({
  method: "POST",
}).handler(async ({ data }: AddPersonToDBData) => {
  const { value, addingInstagram } = data;

  const [person] = addingInstagram
    ? await db.insert(peopleTable).values({ instagram: value }).returning()
    : await db.insert(peopleTable).values({ facebook: value }).returning();

  return person;
});

// UPDATE
export const updatePersonOnDB = createServerFn({
  method: "POST",
})
  .validator((data: UpdatePersonData) => data)
  .handler(async ({ data }) => {
    const [updatedPerson] = await db
      .update(peopleTable)
      .set({
        facebook: data.facebook,
        facebookHandle: data.facebookHandle,
        instagram: data.instagram,
      })
      .where(eq(peopleTable.id, data.id))
      .returning();

    if (!updatedPerson) {
      throw new Error(`Person with ID ${data.id} was not found.`);
    }

    return updatedPerson;
  });
