import { useEffect, useRef } from "react"
import { usePrints } from "../../hooks/usePrints"
import UpdateImage from "./UpdateImage"
import { Link } from "@tanstack/react-router"
import { CaretLeftIcon } from "@phosphor-icons/react"
import UpdateImageSearchField from "./UpdateImageSearchField"
import { useUpdateSearchStore } from "../../stores/useUpdateSearchStore"
import { useDebounce } from "../../hooks/useDebounce"
import { useDbImageStore } from "../../stores/useDbImageStore"

export default function UpdateImagesList() {
  // DB images
  const setImages = useDbImageStore((state) => state.setImages)

  // Search
  const searchQuery = useUpdateSearchStore((state) => state.searchQuery)
  const debouncedSearchQuery = useDebounce(searchQuery)

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    usePrints([], debouncedSearchQuery, ["dateTaken"], true)

  useEffect(() => {
    if (!data) return

    setImages(data.pages.flat())
  }, [data, setImages])

  const observerTarget = useRef<HTMLDivElement>(null)

  const images = data?.pages.flat() ?? []

  useEffect(() => {
    const target = observerTarget.current

    if (!target || !hasNextPage || isFetchingNextPage) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          fetchNextPage()
        }
      },
      {
        rootMargin: "200px",
      },
    )

    observer.observe(target)

    return () => observer.disconnect()
  }, [fetchNextPage, hasNextPage, isFetchingNextPage])

  return (
    <div className="w-full bg-surface text-foreground h-screen">
      <div className="w-full border-b border-foreground/25 p-4 mb-4">
        {/* Header */}
        <Link
          to="/"
          className="text-xl font-semibold hover:text-foreground/75 flex items-center gap-4 transition-all duration-200 cursor-pointer mb-4"
        >
          <CaretLeftIcon weight="bold" />
          <p>Return</p>
        </Link>

        {/* Search bar */}
        <UpdateImageSearchField />
      </div>

      <div className="h-full flex flex-col gap-2 flex-1 min-h-0 overflow-y-auto p-2">
        {images.map((image) => (
          <UpdateImage key={image.image.id} image={image} />
        ))}
      </div>

      <div ref={observerTarget} className="h-4 shrink-0" />

      {isLoading && (
        <p className="text-center p-3 shrink-0">Loading images...</p>
      )}

      {isFetchingNextPage && (
        <p className="text-center p-3 shrink-0">Loading more images...</p>
      )}
    </div>
  )
}
