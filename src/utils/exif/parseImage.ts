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

    const flash = exif?.Flash?.startsWith("Flash fired") ?? false

    // Split "and" or "," into an array
    const peoplePlain = (exif?.ImageDescription ?? "")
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

    image.fileName = exif?.PreservedFileName
    image.cameraName = exif?.Make
    image.cameraModel = exif?.Model
    image.lensModel = exif?.LensModel
    image.iso = exif?.ISO
    image.exposureTime = exif?.ExposureTime
    image.aperture = exif?.FNumber
    image.shotFocalLength = exif?.FocalLength
    image.flash = flash
    image.dateTimeOriginal = exif?.DateTimeOriginal
    image.newDateTimeOriginal = exif?.DateTimeOriginal
    image.people = []
    image.unresolvedPeople = peoplePlain
    image.keywords = exif?.subject ?? []
    image.newKeywords = exif?.subject ?? []
    image.photographer = exif?.Creator ?? exif?.Artist ?? ""
    image.copyright = exif?.Rights ?? exif?.Copyright ?? ""

    resolvePeople(image.unresolvedPeople, image.people, people)

    // Category from keywords
    const imageIdentity: {
      category: number
      number: number
    } = parseCategory(image.keywords)

    image.category = imageIdentity.category
    image.number = imageIdentity.number
  } catch (error) {
    console.error(`Failed to parse image: ${file.name}`, error)
  }

  return image
}
