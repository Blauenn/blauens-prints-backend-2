import { resolvePeople } from "#/functions/exif"
import { navigateImage, removeSelectedImage } from "#/functions/images"
import type { ImportedImageData } from "#/types/Image"
import {
  CaretCircleLeftIcon,
  CaretCircleRightIcon,
  ImagesIcon,
  PlusCircleIcon,
  TrashIcon,
} from "@phosphor-icons/react"
import { useEffect, useRef } from "react"
import { CreateSectionHeader } from "../ui/CreateSectionHeader"
import { parseNewImageFiles } from "#/utils/files"
import { useImagePreviewUrls } from "#/hooks/images/useImagePreviewUrls"

type Props = {
  images: ImportedImageData[]
  setImages: React.Dispatch<React.SetStateAction<ImportedImageData[]>>
  selectedIndex: number
  setSelectedIndex: React.Dispatch<React.SetStateAction<number>>
  className?: string
}

export default function FileSelector({
  images,
  setImages,
  selectedIndex,
  setSelectedIndex,
  className,
}: Props) {
  const imageUrls = useImagePreviewUrls(images.map((image) => image.file))

  const inputRef = useRef<HTMLInputElement>(null)

  function selectImage(index: number) {
    setImages((currentImages) =>
      currentImages.map((image, imageIndex) => {
        if (imageIndex !== index) {
          return image
        }

        resolvePeople(image.unresolvedPeople, image.people)

        return { ...image }
      }),
    )

    setSelectedIndex(index)
  }

  async function handleFilesSelect(files: File[]) {
    const parsedImages = await parseNewImageFiles(files, images)

    setImages((current) => {
      const nextImages = [...current, ...parsedImages]

      setSelectedIndex(nextImages.length - parsedImages.length)

      return nextImages
    })
  }

  function handleFiles(files: FileList | null) {
    if (!files) return

    handleFilesSelect(Array.from(files))
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    handleFiles(event.target.files)
    event.target.value = ""
  }

  function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault()

    handleFiles(event.dataTransfer.files)
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement

      // Ignore keypress if an input is focused
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement
      ) {
        return
      }

      if (event.key === "ArrowLeft") {
        navigateImage({
          setSelectedIndex,
          direction: -1,
          imagesLength: images.length,
          setImages,
        })
      }

      if (event.key === "ArrowRight") {
        navigateImage({
          setSelectedIndex,
          direction: 1,
          imagesLength: images.length,
          setImages,
        })
      }
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [images.length, setImages, setSelectedIndex])

  return (
    <section
      className={`bg-surface text-foreground rounded-md p-4 ${className}`}
    >
      <div className="flex items-center justify-between mb-4">
        <CreateSectionHeader icon={ImagesIcon} label="Image file selector" />

        {images.length > 0 && (
          <div className="flex flex-row gap-6 items-center">
            <TrashIcon
              weight="duotone"
              className="text-3xl opacity-50 hover:opacity-100 hover:text-red-400 transition-all duration-200 cursor-pointer"
              onClick={() =>
                removeSelectedImage({
                  images,
                  setImages,
                  selectedIndex,
                  setSelectedIndex,
                })
              }
            />
            <div className="flex gap-2">
              <CaretCircleLeftIcon
                weight="duotone"
                className={`text-3xl opacity-50 hover:opacity-100 transition-all duration-200 cursor-pointer`}
                onClick={() =>
                  navigateImage({
                    setSelectedIndex,
                    direction: -1,
                    imagesLength: images.length,
                    setImages,
                  })
                }
              />
              <CaretCircleRightIcon
                weight="duotone"
                className={`text-3xl opacity-50 hover:opacity-100 transition-all duration-200 cursor-pointer`}
                onClick={() =>
                  navigateImage({
                    setSelectedIndex,
                    direction: 1,
                    imagesLength: images.length,
                    setImages,
                  })
                }
              />
            </div>
            <PlusCircleIcon
              weight="duotone"
              className="text-3xl opacity-50 hover:opacity-100 hover:text-green-600 transition-all duration-200 cursor-pointer"
              onClick={() => inputRef.current?.click()}
            />
          </div>
        )}
      </div>

      <div
        onClick={() => {
          if (images.length == 0) {
            inputRef.current?.click()
          }
        }}
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
        className={`w-full bg-foreground/10 rounded-md grid grid-cols-9 max-h-60 overflow-y-auto gap-2 select-none p-3`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleChange}
          className="hidden"
        />
        {images.length > 0 ? (
          images.map((image: ImportedImageData, index: number) => (
            <div
              onClick={(event) => {
                event.stopPropagation()
                selectImage(index)
              }}
              key={index}
              className={`flex flex-col bg-foreground hover:bg-foreground/75 rounded-md transition-all duration-200 cursor-pointer`}
            >
              <div className="h-full flex items-start justify-center">
                <img
                  src={imageUrls[index]}
                  alt={image.fileName}
                  className="rounded-md shadow-sm"
                />
              </div>
              <p className="text-surface text-[11px] w-full truncate text-center py-1.5">
                {image.fileName}
              </p>
            </div>
          ))
        ) : (
          <div className="col-span-full min-h-64 flex flex-col gap-4 items-center justify-center">
            <ImagesIcon size={64} className="opacity-50" />
            <p className="text-xl italic opacity-50">
              Drag and drop images here...
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
