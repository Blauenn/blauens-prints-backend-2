import { useState } from "react"
import { CloudArrowUpIcon } from "@phosphor-icons/react"
import { useImageStore } from "../../stores/useImageStore"
import { uploadImageToDB } from "#/data/create/images/images.function"

export default function ImageUploadButton() {
  const [isUploading, setIsUploading] = useState(false)

  const selectedImage = useImageStore(
    (state) => state.images[state.selectedIndex!],
  )
  const removeImage = useImageStore((state) => state.removeImage)

  async function handleUpload() {
    if (!selectedImage) return

    setIsUploading(true)

    try {
      const { file, ...imageData } = selectedImage

      await uploadImageToDB({
        data: imageData,
      })

      removeImage(selectedImage)
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <button
      onClick={handleUpload}
      disabled={isUploading || !selectedImage}
      className="relative bg-white/10 hover:bg-white/75 backdrop-blur-xl text-surface/25 hover:text-surface/75 border border-white/10 shadow-lg shadow-black/10 ring-1 ring-black/5 rounded-full p-6 transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <CloudArrowUpIcon weight="duotone" className="text-5xl" />
    </button>
  )
}
