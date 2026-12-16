import { createServerFn } from "@tanstack/react-start"
import { getPrintLabs } from "./printLabs.server"

export const getPrintLabsFn = createServerFn({
  method: "GET",
}).handler(async () => {
  return getPrintLabs()
})
