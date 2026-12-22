import { useEffect, useRef, useState } from "react"
import { useImageStore } from "../../stores/useImageStore"
import { usePeople } from "#/data/create/people/usePeople"
import { parseImages } from "#/utils/exif/parseImages"
import FileImage from "./FileImage"
import { useCategoryNumberStore } from "#/routes/settings/stores/useCategoryNumberStore"

export default function FileSelector() {
  // Imported images
  const images = useImageStore((state) => state.images)
  const addImages = useImageStore((state) => state.addImages)

  // People info from server
  const { data: people = [] } = usePeople()

  // Setting
  const categories = useCategoryNumberStore((state) => state.categories)

  // Input / Dropover
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  async function handleFiles(files: FileList | null) {
    if (!files) return

    const parsedImages = await parseImages(
      Array.from(files),
      people,
      categories,
    )

    addImages(parsedImages)
  }

  function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setIsDragging(false)

    handleFiles(event.dataTransfer.files)
  }

  // Each imported image
  const containerRef = useRef<HTMLDivElement>(null)
  const selectedIndex = useImageStore((state) => state.selectedIndex)

  // Follow the image when selection changes
  useEffect(() => {
    if (selectedIndex === null || !containerRef.current) return

    const container = containerRef.current

    const selectedImage = container.querySelector(
      `[data-image-index="${selectedIndex}"]`,
    ) as HTMLElement | null

    if (!selectedImage) return

    const containerRect = container.getBoundingClientRect()
    const imageRect = selectedImage.getBoundingClientRect()

    if (imageRect.left < containerRect.left) {
      container.scrollTo({
        left: container.scrollLeft + imageRect.left - containerRect.left - 128,
        behavior: "smooth",
      })
    } else if (imageRect.right > containerRect.right) {
      container.scrollTo({
        left:
          container.scrollLeft + imageRect.right - containerRect.right + 128,
        behavior: "smooth",
      })
    }
  }, [selectedIndex])

  return (
    // TODO: Deduplicate images during import

    <div
      ref={containerRef}
      onClick={() => inputRef.current?.click()}
      onDragOver={(event) => {
        event.preventDefault()
        setIsDragging(true)
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`min-h-30 min-w-0 max-w-full w-full flex flex-nowrap items-center ${
        images.length > 0 ? "justify-start" : "justify-center"
      } gap-2 rounded-md overflow-x-scroll overflow-y-hidden overscroll-x-contain p-2 cursor-pointer transition-all duration-200 no-scrollbar ${
        isDragging
          ? "bg-primary/20 border-2 border-primary"
          : "bg-foreground/10 border-2 border-transparent"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={(event) => {
          handleFiles(event.target.files)
          event.target.value = ""
        }}
        className="hidden"
      />

      {images.length > 0 ? (
        images.map((image, index) => (
          <FileImage
            key={`${image.fileName}-${image.dateTimeOriginal}`}
            image={image}
            index={index}
          />
        ))
      ) : (
        <p className="text-sm italic opacity-50">
          Drag and drop images here, or click to browse.
        </p>
      )}
    </div>
  )
}
