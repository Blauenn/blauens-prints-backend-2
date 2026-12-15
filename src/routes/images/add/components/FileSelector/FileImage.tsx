import type { ImportedImageData } from "#/types/Image"
import { useImageStore } from "../../stores/useImageStore"

type Props = {
  image: ImportedImageData
  index: number
}

export default function FileImage({ image, index }: Props) {
  // Change selected index with this function
  const selectedIndex = useImageStore((state) => state.selectedIndex)
  const selectImage = useImageStore((state) => state.selectImage)

  return (
    <div
      data-image-index={index}
      onClick={(event) => {
        event.stopPropagation()
        selectImage(index)
      }}
      className={`shrink-0 w-fit flex flex-col gap-0.5 bg-foreground 
	  ${selectedIndex == index ? "bg-primary" : "hover:bg-primary opacity-50"}
	  rounded-md overflow-hidden p-0.5 transition-all duration-200 cursor-pointer`}
    >
      <img
        src={URL.createObjectURL(image.file)}
        alt={image.fileName}
        className="h-30 w-auto object-contain rounded-md shadow-md"
      />
    </div>
  )
}
