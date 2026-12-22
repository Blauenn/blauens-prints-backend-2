import type { images } from "../../drizzle/schema"
import type { People } from "./People"
import type { PrintJob } from "./Prints"

export type ImportedImageData = {
  file: File
  category: number
  fileName: string
  description?: string
  number: number
  imageUrl: string
  thumbnailUrl: string
  width?: number
  height?: number
  cameraName?: string
  cameraModel?: string
  lensModel?: string
  iso?: number
  exposureTime?: number
  aperture?: number
  shotFocalLength?: number
  flash: boolean
  dateTimeOriginal?: Date
  newDateTimeOriginal?: Date
  unresolvedPeople: string[]
  people: People[]
  printJobs: PrintJob[]
  keywords: string[]
  newKeywords: string[]
  photographer: string
  copyright: string
}

export type UploadImageData = Omit<ImportedImageData, "file">

export type ImageRecord = typeof images.$inferSelect
