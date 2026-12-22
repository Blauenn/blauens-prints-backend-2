import exifr from "exifr"
import type { ImportedImageData } from "#/types/Image"
import type { People } from "#/types/People"
import { resolvePeople } from "./resolvePeople"
import { parseCategory } from "./parseCategoty"

export async function parseImage(
  file: File,
  people: People[],
): Promise<ImportedImageData> {
  const image: ImportedImageData = {
    file,
    category: 1,
    fileName: file.name,
    description: "",
    number: 0,
    imageUrl: "",
    thumbnailUrl: "",
    flash: false,
    people: [],
    unresolvedPeople: [],
    printJobs: [],
    keywords: [],
    newKeywords: [],
    photographer: "",
    copyright: "",
  }

  try {
    const exif = await exifr.parse(file, { xmp: true })

    image.fileName = exif?.PreservedFileName
    image.description = exif?.ImageDescription ?? ""

    // Split "and" or "," into an array
    const peoplePlain = (image.description ?? "")
      .split(/\s+and\s+|,/)
      .map((person: string) => person.trim())
      .filter(Boolean)

    // Image width and height
    const dimensions = file.name.match(/(\d+)\s*x\s*(\d+)/)

    if (dimensions) {
      image.width = Number(dimensions[1])
      image.height = Number(dimensions[2])
    }

    // If the dimensions cannot be parsed from the file name
    if (image.width === undefined || image.height === undefined) {
      const bitmap = await createImageBitmap(file)
      image.width = exif?.ExifImageWidth ?? exif?.ImageWidth ?? bitmap.width
      image.height = exif?.ExifImageHeight ?? exif?.ImageHeight ?? bitmap.height
      bitmap.close()
    }

    // Normalize into an array
    const keywords = Array.isArray(exif?.subject)
      ? exif.subject
      : typeof exif?.subject === "string"
        ? [exif.subject]
        : []

    image.keywords = keywords
    image.newKeywords = [...keywords]

    // Category from keywords
    const imageIdentity = parseCategory(image.keywords)

    image.category = imageIdentity.category

    image.cameraName = exif?.Make
    image.cameraModel = exif?.Model
    image.lensModel = exif?.LensModel
    image.iso = exif?.ISO
    image.exposureTime = exif?.ExposureTime
    image.aperture = exif?.FNumber
    image.shotFocalLength = exif?.FocalLength

    const flash = exif?.Flash?.startsWith("Flash fired") ?? false
    image.flash = flash

    image.dateTimeOriginal = exif?.DateTimeOriginal
    image.newDateTimeOriginal = exif?.DateTimeOriginal
    image.people = []
    image.unresolvedPeople = peoplePlain

    image.photographer = exif?.Creator ?? exif?.Artist ?? ""
    image.copyright = exif?.Rights ?? exif?.Copyright ?? ""

    resolvePeople(image.unresolvedPeople, image.people, people)
  } catch (error) {
    console.error(`Failed to parse image: ${file.name}`, error)
  }

  return image
}
