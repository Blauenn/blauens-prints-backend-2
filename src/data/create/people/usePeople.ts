import { getPeopleForImageImportFn } from "./people.function"
import { useQuery } from "@tanstack/react-query"

export function usePeople() {
  return useQuery({
    queryKey: ["people"],
    queryFn: () => getPeopleForImageImportFn(),
  })
}
