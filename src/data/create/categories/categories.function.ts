import { createServerFn } from "@tanstack/react-start"
import { getCategories } from "./categories.server"

export const getCategoriesFn = createServerFn({
  method: "GET",
}).handler(async () => {
  return getCategories()
})
