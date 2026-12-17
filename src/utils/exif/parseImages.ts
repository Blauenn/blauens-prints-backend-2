import type { CategoryStartingNumber } from "#/routes/settings/stores/useCategoryNumberStore"
import type { ImportedImageData } from "#/types/Image"
import type { People } from "#/types/People"
import { parseImage } from "./parseImage"

export async function parseImages(
  files: File[],
  people: People[],
  categories: CategoryStartingNumber[],
): Promise<ImportedImageData[]> {
  const images: ImportedImageData[] = []

  // Initialize counters from settings
  const nextNumbers = new Map(
    categories.map((category) => [category.id, category.startingNumber]),
  )

  for (const file of files) {
    const image = await parseImage(file, people)

    image.number = nextNumbers.get(image.category) ?? 1
    nextNumbers.set(image.category, image.number + 1)
    images.push(image)
  }

  return images
}
