import type { Category } from "#/types/Category"
import { useImageStore } from "../../stores/useImageStore"

type Props = {
  category: Category
}

export default function CategoryItem({ category }: Props) {
  // Image
  const selectedImage = useImageStore(
    (state) => state.images[state.selectedIndex!],
  )
  const setCategory = useImageStore((state) => state.setCategory)

  return (
    <div
      onClick={() => {
        setCategory(category.id)
      }}
      className={`${
        selectedImage.category == category.id
          ? "bg-primary text-foreground"
          : "bg-foreground hover:bg-foreground/75 text-surface"
      } rounded-md px-3 py-1.5 transition-all duration-200 cursor-pointer`}
    >
      <p className="text-sm">{category.name}</p>
    </div>
  )
}
