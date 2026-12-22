import { createServerFn } from "@tanstack/react-start"
import { z } from "zod"

import { getPrintDetails, getPrints } from "./prints.server"
import { queryOptions } from "@tanstack/react-query"

export const getPrintsFn = createServerFn({
  method: "GET",
})
  .validator(
    z.object({
      page: z.number().int().min(1).default(1),
      existingIds: z.array(z.number().int()).default([]),
      searchQuery: z.string().default(""),
      sortBy: z.array(z.string()).default([]),
      descending: z.boolean().default(true),
    }),
  )
  .handler(({ data }) =>
    getPrints(
      data.page,
      data.existingIds,
      data.searchQuery,
      data.sortBy,
      data.descending,
    ),
  )

export const getPrintDetailsFn = createServerFn({
  method: "GET",
})
  .validator(z.number().int().positive())
  .handler(({ data }) => getPrintDetails(data))

export function printDetailsQueryOptions(id: number) {
  return queryOptions({
    queryKey: ["print-details", id],
    queryFn: () => getPrintDetailsFn({ data: id }),
    staleTime: 60 * 60 * 1000,
  })
}
