import { Categories } from "#/constants/categories";
import { updateSelectedImage } from "#/functions/images";
import type { ImportedImageData } from "#/types/Image";
import { ArchiveIcon, CaretDownIcon, CaretUpIcon } from "@phosphor-icons/react";

type Props = {
  selectedImage: ImportedImageData;
  setImages: React.Dispatch<React.SetStateAction<ImportedImageData[]>>;
  selectedIndex: number;
  className?: string;
};

export default function FileCategory({
  selectedImage,
  setImages,
  selectedIndex,
  className,
}: Props) {
  function handleCategoryChange(event: React.ChangeEvent<HTMLInputElement>) {
    const categoryId = Number(event.target.value);

    setImages((current) =>
      current.map((image, index) =>
        index === selectedIndex ? { ...image, category: categoryId } : image,
      ),
    );
  }

  return (
    <section className={`section-box flex gap-8 ${className}`}>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <ArchiveIcon size={32} weight="duotone" />
          <h1 className="text-xl font-bold">Category</h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {Categories.map((category) => (
            <label
              key={category.id}
              className={`button border border-gray-200 hover:border-invisible hover:text-white
		  ${category.background_hover}
		  ${
        selectedImage.category === category.id &&
        `text-white border-invisible ${category.background}`
      }`}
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

        <div className="flex-1 flex justify-between items-center gap-4 border border-gray-200 p-4 rounded-xl">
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
              className={`opacity-50 hover:opacity-100 cursor-pointer transition-all duration-100
		  ${Categories[selectedImage.category - 1].color_hover}`}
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
              className={`opacity-50 hover:opacity-100 -translate-y-2 cursor-pointer transition-all duration-100 ${Categories[selectedImage.category - 1].color_hover} `}
            />
          </div>

          <h2
            className={`text-6xl tracking-widest font-bold text-end 
		  ${Categories[selectedImage.category - 1].color}`}
          >
            {selectedImage.number}
          </h2>
        </div>
      </div>
    </section>
  );
}
