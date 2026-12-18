import { create } from "zustand"
import { persist } from "zustand/middleware"

type CreateSettingsStore = {
  restrictUploadWithoutImageUrls: boolean
  restrictUploadWithoutPrintJobs: boolean

  setRestrictUploadWithoutImageUrls: (value: boolean) => void
  setRestrictUploadWithoutPrintJobs: (value: boolean) => void
}

export const useCreateSettingsStore = create<CreateSettingsStore>()(
  persist(
    (set) => ({
      restrictUploadWithoutImageUrls: false,
      restrictUploadWithoutPrintJobs: false,

      setRestrictUploadWithoutImageUrls: (value) =>
        set({ restrictUploadWithoutImageUrls: value }),

      setRestrictUploadWithoutPrintJobs: (value) =>
        set({ restrictUploadWithoutPrintJobs: value }),
    }),
    {
      name: "create-settings",
    },
  ),
)
