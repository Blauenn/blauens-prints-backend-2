import { createServerFn } from "@tanstack/react-start"
import { getPeopleForImageImport } from "./people.server"

export const getPeopleForImageImportFn = createServerFn({
  method: "GET",
}).handler(async () => {
  return getPeopleForImageImport()
})

import { createPerson } from "./people.server"

export const createPersonFn = createServerFn({
  method: "POST",
})
  .validator((data: { value: string; isInstagram: boolean }) => data)
  .handler(async ({ data }) => {
    return createPerson(data.value, data.isInstagram)
  })
