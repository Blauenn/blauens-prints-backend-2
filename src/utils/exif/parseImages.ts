import type { ImportedImageData } from "#/types/Image"
import type { People } from "#/types/People"
import { parseImage } from "./parseImage"

export async function parseImages(
  files: File[],
  people: People[],
): Promise<ImportedImageData[]> {
  const images: ImportedImageData[] = []

  for (const file of files) {
    const image = await parseImage(file, people)
    images.push(image)
  }

  return images
}
