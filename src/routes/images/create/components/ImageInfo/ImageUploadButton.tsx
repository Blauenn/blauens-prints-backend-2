import { useState } from "react"
import { CloudArrowUpIcon, CloudXIcon } from "@phosphor-icons/react"
import { useImageStore } from "../../stores/useImageStore"
import { uploadImageToDB } from "#/data/create/images/images.function"
import { useCreateSettingsStore } from "#/routes/settings/stores/useCreateSettingsStore"

export default function ImageUploadButton() {
  // Images
  const selectedImage = useImageStore(
    (state) => state.images[state.selectedIndex!],
  )
  const removeImage = useImageStore((state) => state.removeImage)

  // Settings
  const { restrictUploadWithoutImageUrls, restrictUploadWithoutPrintJobs } =
    useCreateSettingsStore()

  function validateImageUrls() {
    if (!restrictUploadWithoutImageUrls) return true
    if (!selectedImage) return false

    return selectedImage.imageUrl !== "" || selectedImage.thumbnailUrl !== ""
  }

  function validatePrintJobs() {
    if (!restrictUploadWithoutPrintJobs) return true
    if (!selectedImage) return false

    return selectedImage.people.length > 0
  }

  // Uploading
  const canUpload = selectedImage && validateImageUrls() && validatePrintJobs()
  const [isUploading, setIsUploading] = useState(false)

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
      disabled={isUploading || !canUpload}
      className={`
	  relative rounded-full p-6
	  bg-white/50 hover:bg-white
	  backdrop-blur-md hover:backdrop-blur-2xl
	  text-surface/50 hover:text-surface/80
	  border border-white/10
	  shadow-lg shadow-black/10 ring-2 ring-black/5
	  transition-all duration-300 cursor-pointer

	  disabled:bg-white/15
	  disabled:hover:bg-white/15
	  disabled:hover:backdrop-blur-md
	  disabled:hover:text-surface/50
	  disabled:cursor-not-allowed
	  ${isUploading ? "animate-pulse" : ""}`}
    >
      {isUploading ? (
        <CloudArrowUpIcon weight="duotone" className="text-5xl" />
      ) : canUpload ? (
        <CloudArrowUpIcon weight="duotone" className="text-5xl" />
      ) : (
        <CloudXIcon weight="duotone" className="text-5xl" />
      )}
    </button>
  )
}
