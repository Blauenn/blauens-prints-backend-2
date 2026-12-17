import { HashIcon } from "@phosphor-icons/react"
import SettingSectionHeader from "../../ui/SettingSectionHeader"
import { useCategoryNumberStore } from "#/routes/settings/stores/useCategoryNumberStore"
import SettingCategoryNumberSection from "./SettingCategoryNumberSection"

export default function SettingCategoryNumber() {
  const categories = useCategoryNumberStore((state) => state.categories)
  const setStartingNumber = useCategoryNumberStore(
    (state) => state.setStartingNumber,
  )

  return (
    <div className="bg-surface text-foreground rounded-md p-4">
      <SettingSectionHeader
        Icon={HashIcon}
        label="Default starting number"
        description="Change default starting number for each categories when the images are imported."
        className="mb-6"
      />

      <div className="flex flex-wrap gap-4">
        {categories.map((category) => (
          <SettingCategoryNumberSection
            key={category.id}
            categoryName={category.categoryName}
            startingNumber={category.startingNumber}
            onChange={(value) =>
              setStartingNumber({
                ...category,
                startingNumber: value,
              })
            }
          />
        ))}
      </div>
    </div>
  )
}
