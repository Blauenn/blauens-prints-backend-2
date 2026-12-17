import { create } from "zustand"

type PreviousPrintJobDates = {
  sentToLabAt: string | null
  receivedFromLabAt: string | null
  deliveredAt: string | null
}

type PreviousPrintJobStore = {
  previousDates: PreviousPrintJobDates

  setPreviousDate: (
    field: keyof PreviousPrintJobDates,
    value: string | null,
  ) => void
}

export const usePreviousPrintJobStore = create<PreviousPrintJobStore>(
  (set) => ({
    // Default values
    previousDates: {
      sentToLabAt: null,
      receivedFromLabAt: null,
      deliveredAt: null,
    },

    // Update a remembered date
    setPreviousDate: (field, value) =>
      set((state) => ({
        previousDates: {
          ...state.previousDates,
          [field]: value,
        },
      })),
  }),
)
