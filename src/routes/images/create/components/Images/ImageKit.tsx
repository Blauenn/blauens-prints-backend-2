import {
  FileDashedIcon,
  FileTextIcon,
  ImageIcon,
  ImageSquareIcon,
} from "@phosphor-icons/react"
import { CreateSectionHeader } from "../ui/CreateSectionHeader"
import { useImageStore } from "../../stores/useImageStore"
import { useEffect, useState } from "react"
import ImageInfoField from "./ImageInfoField"
import { uploadImageFile } from "#/data/imagekit/uploadImageFile"

export default function ImageKit() {
  // Images
  const selectedImage = useImageStore(
    (state) => state.images[state.selectedIndex!],
  )

  // Update file name in the file name field
  useEffect(() => {
    const originalFileName = selectedImage.file.name
    const lastDotIndex = originalFileName.lastIndexOf(".")
    const fileNameWithoutExtension =
      lastDotIndex === -1
        ? originalFileName
        : originalFileName.substring(0, lastDotIndex)

    const lastHyphenIndex = fileNameWithoutExtension.lastIndexOf("-")

    setFileName(
      lastHyphenIndex === -1
        ? fileNameWithoutExtension
        : fileNameWithoutExtension.substring(0, lastHyphenIndex),
    )

    setFileExtension(
      lastDotIndex === -1 ? "" : originalFileName.substring(lastDotIndex + 1),
    )

    setThumbnailUrlLocal(selectedImage.thumbnailUrl)
    setImageUrlLocal(selectedImage.imageUrl)
  }, [selectedImage])

  const setThumbnailUrl = useImageStore((state) => state.setThumbnailUrl)
  const setImageUrl = useImageStore((state) => state.setImageUrl)

  const [fileName, setFileName] = useState(
    selectedImage.file.name.substring(
      0,
      selectedImage.file.name.lastIndexOf("."),
    ),
  )
  const [fileExtension, setFileExtension] = useState(
    selectedImage.file.name.substring(
      selectedImage.file.name.lastIndexOf(".") + 1,
    ),
  )
  const fullFileName = `${fileName}.${fileExtension}`

  const [thumbnailUrl, setThumbnailUrlLocal] = useState(
    selectedImage.thumbnailUrl,
  )
  const [imageUrl, setImageUrlLocal] = useState(selectedImage.imageUrl)

  // Image uploading
  const [isUploading, setIsUploading] = useState(false)
  async function handleUpload() {
    try {
      setIsUploading(true)

      const { imageUrl } = await uploadImageFile({
        file: selectedImage.file,
        fileName: fullFileName,
      })

      setImageUrlLocal(imageUrl)
      setThumbnailUrlLocal(imageUrl)

      setImageUrl(imageUrl)
      setThumbnailUrl(imageUrl)
    } catch (error) {
      console.error("ImageKit upload failed:", error)
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="w-full h-full min-h-0 bg-surface text-foreground rounded-md flex flex-col p-4 overflow-hidden">
      <CreateSectionHeader
        icon={ImageIcon}
        label="Image URLs"
        className="mb-4"
      />

      <div className="bg-foreground/10 rounded-md p-3 mb-6">
        <div className="flex items-center gap-2 mb-3">
          {/* File name */}
          <div className="basis-[65%]">
            <ImageInfoField
              Icon={FileTextIcon}
              label="File name"
              value={fileName}
              onChange={setFileName}
            />
          </div>

          <p className="self-end text-2xl">.</p>

          {/* File extension */}
          <div className="basis-[35%]">
            <ImageInfoField
              disabled
              Icon={FileDashedIcon}
              label="Extension"
              value={fileExtension}
              onChange={setFileExtension}
            />
          </div>
        </div>

        {/* Image upload button */}
        <button
          disabled={isUploading}
          onClick={handleUpload}
          className="bg-foreground hover:bg-foreground/75 text-surface rounded-md px-3 py-2 transition-all duration-200 cursor-pointer disabled:opacity-25 disabled:cursor-not-allowed"
        >
          <p className="text-[12px]">Upload image</p>
        </button>
      </div>

      <div className="flex flex-col items-center gap-4">
        {/* Thumbnail URL */}
        <ImageInfoField
          Icon={ImageSquareIcon}
          label="Thumbnail URL"
          value={thumbnailUrl}
          onChange={(value) => {
            setThumbnailUrlLocal(value)
            setThumbnailUrl(value)
          }}
        />

        {/* Image URL */}
        <ImageInfoField
          Icon={ImageIcon}
          label="Image URL"
          value={imageUrl}
          onChange={(value) => {
            setImageUrlLocal(value)
            setImageUrl(value)
          }}
        />
      </div>
    </div>
  )
}
