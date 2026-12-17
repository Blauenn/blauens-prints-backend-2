import { create } from "zustand"
import { persist } from "zustand/middleware"

export type CategoryStartingNumber = {
  id: number
  categoryName: string
  startingNumber: number
}

type CategoryNumberStore = {
  categories: CategoryStartingNumber[]
  setStartingNumber: (category: CategoryStartingNumber) => void
}

export const useCategoryNumberStore = create<CategoryNumberStore>()(
  persist(
    (set) => ({
      categories: [
        { id: 1, categoryName: "Wiwi", startingNumber: 1 },
        { id: 2, categoryName: "Blauens Meisterwerk", startingNumber: 1 },
        { id: 3, categoryName: "Non-Blauens Meisterwerk", startingNumber: 1 },
        { id: 4, categoryName: "Four-legged Friends", startingNumber: 1 },
        { id: 5, categoryName: "Randoms", startingNumber: 1 },
        { id: 6, categoryName: "Graduations", startingNumber: 1 },
      ],

      setStartingNumber: (category) =>
        set((state) => {
          const updatedCategory = {
            ...category,
            startingNumber: Math.max(0, category.startingNumber),
          }

          const exists = state.categories.some(
            (item) => item.id === category.id,
          )

          if (exists) {
            return {
              categories: state.categories.map((item) =>
                item.id === category.id ? updatedCategory : item,
              ),
            }
          }

          return {
            categories: [...state.categories, updatedCategory],
          }
        }),
    }),
    {
      name: "category-starting-numbers",
    },
  ),
)
