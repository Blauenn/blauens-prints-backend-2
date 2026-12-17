import { upload } from "@imagekit/javascript"
import { getImageKitAuth } from "./imagekit.function"

type Props = {
  file: File
  fileName: string
}

export async function uploadImageFile({ file, fileName }: Props) {
  const auth = await getImageKitAuth()

  const response = await upload({
    file,
    fileName,
    ...auth,
    publicKey: import.meta.env.VITE_IMAGEKIT_PUBLIC_KEY,
    folder: "/blauens-prints",
    useUniqueFileName: false,
  })

  if (!response.url || !response.thumbnailUrl) {
    throw new Error("ImageKit did not return image URLs")
  }

  return {
    imageUrl: response.url,
    thumbnailUrl: response.thumbnailUrl,
  }
}
