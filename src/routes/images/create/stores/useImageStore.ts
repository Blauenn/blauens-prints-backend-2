import type { ImportedImageData } from "#/types/Image"
import type { People } from "#/types/People"
import type { PrintJob } from "#/types/Prints"
import { resolvePeople } from "#/utils/exif/resolvePeople"
import { create } from "zustand"

type ImageState = {
  images: ImportedImageData[]
  selectedIndex: number | null

  upsertPrintJob: (
    personId: number,
    updates: Partial<Omit<PrintJob, "personId">>,
  ) => void

  selectImage: (index: number) => void
  removeImage: (image: ImportedImageData) => void
  clearImages: () => void
  addImages: (images: ImportedImageData[]) => void

  resolveSelectedPeople: (people: People[]) => void
  togglePerson: (person: People) => void
  removeUnresolvedPerson: (name: string) => void

  setCategory: (categoryId: number) => void

  setNumber: (amount: number) => void

  setThumbnailUrl: (thumbnailUrl: string) => void
  setImageUrl: (imageUrl: string) => void

  addKeyword: (keyword: string) => void
  removeKeyword: (keyword: string) => void
  resetKeywords: () => void

  setNewDateTimeOriginal: (date: Date) => void

  previousImage: () => void
  nextImage: () => void
}

export const useImageStore = create<ImageState>((set) => ({
  images: [],
  selectedIndex: null,

  selectImage: (index) =>
    set((state) => {
      if (index < 0 || index >= state.images.length) return state

      return { selectedIndex: index }
    }),

  addImages: (newImages) =>
    set((state) => ({
      images: [...state.images, ...newImages],
      selectedIndex: state.selectedIndex ?? (newImages.length > 0 ? 0 : null),
    })),

  removeImage: (image) =>
    set((state) => {
      const index = state.images.indexOf(image)

      if (index === -1) return state

      const images = state.images.filter((_, i) => i !== index)

      let selectedIndex = state.selectedIndex

      if (selectedIndex === index) {
        selectedIndex =
          images.length > 0 ? Math.min(index, images.length - 1) : null
      } else if (selectedIndex !== null && selectedIndex > index) {
        selectedIndex -= 1
      }

      return { images, selectedIndex }
    }),

  clearImages: () => set(() => ({ images: [], selectedIndex: null })),

  // Print jobs
  upsertPrintJob: (personId, updates) =>
    set((state) => {
      if (state.selectedIndex === null) return state

      const images = [...state.images]
      const image = images[state.selectedIndex]

      const existingJob = image.printJobs.find(
        (job) => job.personId === personId,
      )

      const printJob: PrintJob = existingJob
        ? { ...existingJob, ...updates }
        : {
            personId,
            printLabId: 1,
            size: "4x6",
            paperType: "Matte",
            sentToLabAt: "2023-01-01 12:00:00",
            receivedFromLabAt: "2023-01-01 12:00:00",
            deliveredAt: null,
            deliveredTo: personId,
            ...updates,
          }

      images[state.selectedIndex] = {
        ...image,
        printJobs: existingJob
          ? image.printJobs.map((job) =>
              job.personId === personId ? printJob : job,
            )
          : [...image.printJobs, printJob],
      }

      return { images }
    }),

  // People
  resolveSelectedPeople: (people) =>
    set((state) => {
      if (state.selectedIndex === null) return state

      const selectedImage = state.images[state.selectedIndex]

      if (!selectedImage) return state

      const selectedPeople = [...selectedImage.people]
      const unresolvedPeople = [...selectedImage.unresolvedPeople]

      resolvePeople(unresolvedPeople, selectedPeople, people)

      const images = [...state.images]

      images[state.selectedIndex] = {
        ...selectedImage,
        people: selectedPeople,
        unresolvedPeople,
      }

      return { images }
    }),

  togglePerson: (person: People) =>
    set((state) => {
      if (state.selectedIndex === null) return state

      const selectedImage = state.images[state.selectedIndex]
      if (!selectedImage) return state

      const isSelected = selectedImage.people.some(
        (selectedPerson) => selectedPerson.id === person.id,
      )

      const updatedPeople = isSelected
        ? selectedImage.people.filter(
            (selectedPerson) => selectedPerson.id !== person.id,
          )
        : [...selectedImage.people, person]

      const images = [...state.images]

      images[state.selectedIndex] = {
        ...selectedImage,
        people: updatedPeople,
      }

      return { images }
    }),

  removeUnresolvedPerson: (name) =>
    set((state) => {
      if (state.selectedIndex === null) return state

      const images = [...state.images]

      images[state.selectedIndex] = {
        ...images[state.selectedIndex],
        unresolvedPeople: images[state.selectedIndex].unresolvedPeople.filter(
          (person) => person !== name,
        ),
      }

      return { images }
    }),

  // Category
  setCategory: (category) =>
    set((state) => {
      if (state.selectedIndex === null) return state

      const selectedImage = state.images[state.selectedIndex]
      if (!selectedImage) return state

      const images = [...state.images]

      images[state.selectedIndex] = {
        ...selectedImage,
        category,
      }

      return { images }
    }),

  // Number
  setNumber: (number) =>
    set((state) => {
      if (state.selectedIndex === null) return state

      const images = [...state.images]
      const selectedImage = images[state.selectedIndex]

      if (!selectedImage) return state

      const difference = number - selectedImage.number
      const category = selectedImage.category

      // Update the number of images from the selectedIndex onwards...
      // within the same category.
      for (let i = state.selectedIndex; i < images.length; i++) {
        if (images[i].category !== category) continue

        images[i] = {
          ...images[i],
          number: images[i].number + difference,
        }
      }

      return { images }
    }),

  // Images URL
  setThumbnailUrl: (thumbnailUrl) =>
    set((state) => {
      if (state.selectedIndex === null) return state

      const images = [...state.images]

      images[state.selectedIndex] = {
        ...images[state.selectedIndex],
        thumbnailUrl,
      }

      return { images }
    }),

  setImageUrl: (imageUrl) =>
    set((state) => {
      if (state.selectedIndex === null) return state

      const images = [...state.images]

      images[state.selectedIndex] = {
        ...images[state.selectedIndex],
        imageUrl,
      }

      return { images }
    }),

  // Keywords
  addKeyword: (keyword) =>
    set((state) => {
      if (state.selectedIndex === null) return state

      const selectedImage = state.images[state.selectedIndex]
      if (!selectedImage) return state

      // Don't add if keyword already exists
      if (
        selectedImage.newKeywords.some(
          (item) => item.toLowerCase() === keyword.toLowerCase(),
        )
      ) {
        return state
      }

      const images = [...state.images]

      images[state.selectedIndex] = {
        ...selectedImage,
        newKeywords: [...selectedImage.newKeywords, keyword],
      }

      return { images }
    }),

  removeKeyword: (keyword) =>
    set((state) => {
      if (state.selectedIndex === null) return state

      const selectedImage = state.images[state.selectedIndex]
      if (!selectedImage) return state

      const images = [...state.images]

      images[state.selectedIndex] = {
        ...selectedImage,
        newKeywords: selectedImage.newKeywords.filter(
          (item) => item !== keyword,
        ),
      }

      return { images }
    }),

  resetKeywords: () =>
    set((state) => {
      if (state.selectedIndex === null) return state

      const selectedImage = state.images[state.selectedIndex]
      if (!selectedImage) return state

      const images = [...state.images]

      images[state.selectedIndex] = {
        ...selectedImage,
        newKeywords: [...selectedImage.keywords],
      }

      return { images }
    }),

  // Datetime original
  setNewDateTimeOriginal: (date) =>
    set((state) => {
      if (state.selectedIndex === null) return state

      const selectedImage = state.images[state.selectedIndex]
      if (!selectedImage) return state

      const images = [...state.images]

      // Adjusting newDateTimeOriginal and not dateTimeOriginal
      images[state.selectedIndex] = {
        ...selectedImage,
        newDateTimeOriginal: date,
      }

      return { images }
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
