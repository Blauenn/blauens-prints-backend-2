import { Categories } from "#/constants/categories"
import { updateSelectedImage } from "#/functions/images"
import type { ImportedImageData } from "#/types/Image"
import { ArchiveIcon, CaretDownIcon, CaretUpIcon } from "@phosphor-icons/react"
import { CreateSectionHeader } from "../ui/CreateSectionHeader"

type Props = {
  selectedImage: ImportedImageData
  setImages: React.Dispatch<React.SetStateAction<ImportedImageData[]>>
  selectedIndex: number
  className?: string
}

export default function FileCategory({
  selectedImage,
  setImages,
  selectedIndex,
  className,
}: Props) {
  function handleCategoryChange(event: React.ChangeEvent<HTMLInputElement>) {
    const categoryId = Number(event.target.value)

    setImages((current) =>
      current.map((image, index) =>
        index === selectedIndex ? { ...image, category: categoryId } : image,
      ),
    )
  }

  return (
    <section
      className={`flex gap-8 bg-surface text-foreground rounded-md p-4 ${className}`}
    >
      <div className="flex flex-col gap-4">
        <CreateSectionHeader icon={ArchiveIcon} label="Category" />

        <div className="flex flex-wrap gap-2 bg-foreground/10 rounded-md p-3">
          {Categories.map((category) => (
            <label
              key={category.id}
              className="text-[14px] text-primary bg-foreground hover:bg-foreground/75 rounded-md px-3 py-1.5 transition-all duration-200 cursor-pointer"
            >
              <input
                type="radio"
                name="category"
                value={category.id}
                checked={selectedImage.category === category.id}
                onChange={handleCategoryChange}
                className="hidden"
              />
              <span>{category.name}</span>
            </label>
          ))}
        </div>

        <div className="flex justify-between items-center gap-4 bg-foreground/10 rounded-md p-3">
          <div className="translate-y-1 flex flex-col">
            <CaretUpIcon
              onClick={() =>
                updateSelectedImage(
                  "number",
                  selectedImage.number + 1,
                  setImages,
                  selectedIndex,
                )
              }
              size={36}
              weight="duotone"
              className="opacity-90 hover:opacity-70 transition-all duration-200 cursor-pointer"
            />
            <CaretDownIcon
              onClick={() =>
                updateSelectedImage(
                  "number",
                  selectedImage.number - 1,
                  setImages,
                  selectedIndex,
                )
              }
              size={36}
              weight="duotone"
              className="-translate-y-2 opacity-90 hover:opacity-70 transition-all duration-200 cursor-pointer"
            />
          </div>

          <h2
            className={`text-6xl tracking-widest font-black text-end 
		  ${Categories[selectedImage.category - 1].color}`}
          >
            {selectedImage.number}
          </h2>
        </div>
      </div>
    </section>
  )
}
