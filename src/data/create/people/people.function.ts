import { createServerFn } from "@tanstack/react-start"
import { getPeopleForImageImport } from "./people.server"

export const getPeopleForImageImportFn = createServerFn({
  method: "GET",
}).handler(async () => {
  return getPeopleForImageImport()
})
