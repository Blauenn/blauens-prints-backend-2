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

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = usePrints(
    [],
    debouncedSearchQuery,
    ["dateTaken"],
    true,
  )

  useEffect(() => {
    if (!data) return

    setImages(data.pages.flat())
  }, [data, setImages])

  // Load more
  const listRef = useRef<HTMLDivElement>(null)
  const observerTarget = useRef<HTMLDivElement>(null)
  const images = data?.pages.flat() ?? []

  useEffect(() => {
    const target = observerTarget.current
    const root = listRef.current

    if (!target || !root || !hasNextPage || isFetchingNextPage) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          fetchNextPage()
        }
      },
      {
        root,
        rootMargin: "200px",
      },
    )

    observer.observe(target)

    return () => observer.disconnect()
  }, [fetchNextPage, hasNextPage, isFetchingNextPage])

  return (
    <div className="w-full h-dvh bg-surface text-foreground flex flex-col overflow-hidden">
      <div className="w-full border-b border-foreground/25 p-4 mb-3">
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

      <div
        ref={listRef}
        className="flex-1 min-h-0 flex flex-col gap-2 overflow-y-auto p-2"
      >
        {images.map((image) => (
          <UpdateImage key={image.image.id} image={image} />
        ))}

        <div ref={observerTarget} className="h-4 shrink-0" />
      </div>
    </div>
  )
}
