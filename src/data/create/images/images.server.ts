import { db } from "#/db"
import type { UploadImageData } from "#/types/Image"
import { images, printJobs } from "../../../../drizzle/schema"

export async function uploadImageToDB(data: UploadImageData) {
  const imageToInsert = {
    categoryId: data.category,
    filename: data.fileName,
    number: data.number,
    imageUrl: data.imageUrl,
    thumbnailUrl: data.thumbnailUrl,
    width: data.width,
    height: data.height,
    cameraName: data.cameraName,
    cameraModel: data.cameraModel,
    lensModel: data.lensModel,
    iso: data.iso,
    exposureTime: data.exposureTime == null ? null : String(data.exposureTime),
    aperture: data.aperture,
    shotFocalLength: data.shotFocalLength,
    flash: data.flash,
    keywords: data.newKeywords,
    datetimeOriginal: data.newDateTimeOriginal?.toISOString(),
    photographer: data.photographer,
    copyright: data.copyright,
  }

  return await db.transaction(async (transaction) => {
    const [insertedImage] = await transaction
      .insert(images)
      .values(imageToInsert)
      .returning({ id: images.id })

    if (data.printJobs.length > 0) {
      await transaction.insert(printJobs).values(
        data.printJobs.map((job) => ({
          imageId: insertedImage.id,
          personId: job.personId,
          printLabId: job.printLabId ?? null,
          size: job.size,
          paperType: job.paperType,
          sentToLabAt: job.sentToLabAt,
          receivedFromLabAt: job.receivedFromLabAt,
          deliveredAt: job.deliveredAt,
          // deliveredTo should only inserted when the image is actually delivered.
          deliveredTo: job.deliveredAt != null ? job.deliveredTo : null,
        })),
      )
    }

    return {
      imageId: insertedImage.id,
      printJobsCreated: data.printJobs.length,
    }
  })
}
