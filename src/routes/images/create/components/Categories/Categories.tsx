import { ArchiveIcon } from "@phosphor-icons/react"
import { CreateSectionHeader } from "../ui/CreateSectionHeader"
import { useCategories } from "#/data/create/categories/useCategories"
import CategoryItem from "./CategoryItem"
import CategoryNumber from "./CategoryNumber"
import CategoryNumberSettingsButton from "./CategoryNumberSettingsButton"

export default function Categories() {
  // Categories
  const { data: categories = [] } = useCategories()

  return (
    <div className="w-full h-full min-h-0 bg-surface text-foreground rounded-md flex flex-col p-4 overflow-hidden">
      <div className="flex items-center justify-between gap-4 mb-4">
        <CreateSectionHeader icon={ArchiveIcon} label="Category" />

        <CategoryNumberSettingsButton />
      </div>

      <div className="min-h-0 overflow-y-auto">
        {/* Category list */}
        <div className="bg-foreground/10 rounded-md flex flex-wrap gap-3 p-3 mb-4">
          {categories.map((category) => (
            <CategoryItem key={category.id} category={category} />
          ))}
        </div>

        {/* Category number */}
        <CategoryNumber />
      </div>
    </div>
  )
}
