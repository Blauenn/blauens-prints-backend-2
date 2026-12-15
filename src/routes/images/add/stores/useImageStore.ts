import type { ImportedImageData } from "#/types/Image"
import { create } from "zustand"

type ImageState = {
  images: ImportedImageData[]
  selectedIndex: number | null

  addImages: (images: ImportedImageData[]) => void
  selectImage: (index: number) => void

  previousImage: () => void
  nextImage: () => void
}

export const useImageStore = create<ImageState>((set) => ({
  images: [],
  selectedIndex: null,

  addImages: (newImages) =>
    set((state) => ({
      images: [...state.images, ...newImages],
      selectedIndex: state.selectedIndex ?? (newImages.length > 0 ? 0 : null),
    })),

  selectImage: (index) =>
    set((state) => {
      if (index < 0 || index >= state.images.length) return state

      return { selectedIndex: index }
    }),

  // Image navigation
  previousImage: () =>
    set((state) => ({
      selectedIndex:
        state.selectedIndex !== null && state.selectedIndex > 0
          ? state.selectedIndex - 1
          : state.selectedIndex,
    })),

  nextImage: () =>
    set((state) => ({
      selectedIndex:
        state.selectedIndex !== null &&
        state.selectedIndex < state.images.length - 1
          ? state.selectedIndex + 1
          : state.selectedIndex,
    })),
}))
