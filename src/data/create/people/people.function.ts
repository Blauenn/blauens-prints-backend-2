import { createServerFn } from "@tanstack/react-start"
import { createPerson } from "./people.server"
import { getPeopleForImageImport } from "./people.server"
import { updatePerson as updatePersonServer } from "./people.server"
import type { UpdatePersonData } from "#/types/People"

// Select
export const getPeopleForImageImportFn = createServerFn({
  method: "GET",
}).handler(async () => {
  return getPeopleForImageImport()
})

// Insert
export const createPersonFn = createServerFn({
  method: "POST",
})
  .validator((data: { value: string; isInstagram: boolean }) => data)
  .handler(async ({ data }) => {
    return createPerson(data.value, data.isInstagram)
  })

// Update
export const updatePerson = createServerFn({
  method: "POST",
})
  .validator((data: UpdatePersonData) => data)
  .handler(async ({ data }) => {
    return updatePersonServer(data)
  })
