import { parseImage } from "#/functions/exif"
import type { ImportedImageData } from "#/types/Image"

export async function parseNewImageFiles(
  files: File[],
  existingImages: ImportedImageData[],
) {
  const newFiles = files.filter(
    (file) =>
      !existingImages.some(
        (image) =>
          image.file.name === file.name &&
          image.file.size === file.size &&
          image.file.lastModified === file.lastModified,
      ),
  )

  const parsedImages: ImportedImageData[] = []

  // Sequential parsing!!!
  for (const file of newFiles) {
    const image = await parseImage(file)
    parsedImages.push(image)
  }

  return parsedImages
}
