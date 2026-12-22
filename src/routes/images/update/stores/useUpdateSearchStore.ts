import { create } from "zustand"

type UpdateSearchStore = {
  searchQuery: string
  setSearchQuery: (value: string) => void
}

export const useUpdateSearchStore = create<UpdateSearchStore>((set) => ({
  searchQuery: "",

  setSearchQuery: (value) => set({ searchQuery: value }),
}))
