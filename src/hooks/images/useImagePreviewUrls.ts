import { useEffect, useState } from "react"

export function useImagePreviewUrls(files: (File | null)[]) {
  const [imageUrls, setImageUrls] = useState<string[]>([])

  useEffect(() => {
    const urls = files.map((file) => (file ? URL.createObjectURL(file) : ""))

    setImageUrls(urls)

    return () => {
      urls.forEach((url) => {
        if (url) URL.revokeObjectURL(url)
      })
    }
  }, [files])

  return imageUrls
}
