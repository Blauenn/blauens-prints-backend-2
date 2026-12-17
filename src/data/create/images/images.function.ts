import { createServerFn } from "@tanstack/react-start"
import { uploadImageToDB as uploadImageToDBServer } from "./images.server"
import type { UploadImageData } from "#/types/Image"

export const uploadImageToDB = createServerFn({
  method: "POST",
})
  .validator((data: UploadImageData) => data)
  .handler(async ({ data }) => {
    return uploadImageToDBServer(data)
  })
