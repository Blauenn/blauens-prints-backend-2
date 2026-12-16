import { useQuery } from "@tanstack/react-query"
import { getPrintLabsFn } from "./printLabs.function"

export function usePrintLabs() {
  return useQuery({
    queryKey: ["printLabs"],
    queryFn: () => getPrintLabsFn(),
  })
}
