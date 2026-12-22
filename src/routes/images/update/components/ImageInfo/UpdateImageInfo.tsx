import { useDbImageStore } from "../../stores/useDbImageStore"

export default function UpdateImageInfo() {
  // DB image
  const selectedImage = useDbImageStore((state) => {
    const index =
      state.selectedImageId === null
        ? undefined
        : state.imageIndex[state.selectedImageId]

    return index === undefined ? null : state.images[index]
  })

  if (!selectedImage) {
    return (
      <div className="p-8">
        <p>No image selected</p>
      </div>
    )
  }

  return (
    <div className="p-8">
      <p className="text-2xl font-semibold">
        {selectedImage.category.name} - {selectedImage.image.number}
      </p>
    </div>
  )
}
