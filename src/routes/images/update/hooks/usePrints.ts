import { getPrintsFn } from "#/data/update/prints.functions"
import { useInfiniteQuery } from "@tanstack/react-query"

export function usePrints(
  existingIds: number[],
  searchQuery: string,
  sortBy: string[],
  descending: boolean,
) {
  return useInfiniteQuery({
    queryKey: [
      "prints",
      searchQuery.trim() ? existingIds : [],
      searchQuery,
      sortBy,
      descending,
    ],
    queryFn: ({ pageParam }) =>
      getPrintsFn({
        data: {
          page: pageParam,
          existingIds,
          searchQuery,
          sortBy,
          descending,
        },
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.length === 30 ? allPages.length + 1 : undefined
    },
    staleTime: 5 * 60 * 1000,
  })
}
