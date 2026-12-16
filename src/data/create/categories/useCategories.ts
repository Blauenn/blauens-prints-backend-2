import { useQuery } from "@tanstack/react-query"
import { getCategoriesFn } from "./categories.function"

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: () => getCategoriesFn(),
  })
}
