import type { PrintSummary } from "#/data/update/prints.server"
import { create } from "zustand"

type DbImageStore = {
  images: PrintSummary[]
  imageIndex: Record<number, number>
  selectedImageId: number | null

  setImages: (images: PrintSummary[]) => void
  addImages: (images: PrintSummary[]) => void
  updateImage: (image: PrintSummary) => void
  selectImage: (id: number | null) => void
}

export const useDbImageStore = create<DbImageStore>((set) => ({
  images: [],
  imageIndex: {},
  selectedImageId: null,

  setImages: (images) =>
    set(() => ({
      images,
      imageIndex: Object.fromEntries(
        images.map((image, index) => [image.image.id, index]),
      ),
    })),

  addImages: (newImages) =>
    set((state) => {
      const images = [...state.images]
      const imageIndex = { ...state.imageIndex }

      for (const image of newImages) {
        const id = image.image.id

        if (imageIndex[id] !== undefined) continue

        imageIndex[id] = images.length
        images.push(image)
      }

      return { images, imageIndex }
    }),

  updateImage: (updatedImage) =>
    set((state) => {
      const index = state.imageIndex[updatedImage.image.id]

      if (index === undefined) return state

      const images = [...state.images]
      images[index] = updatedImage

      return { images }
    }),

  selectImage: (id) =>
    set({
      selectedImageId: id,
    }),
}))
