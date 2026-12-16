import {
  ArrowsClockwiseIcon,
  ClockClockwiseIcon,
  ClockCounterClockwiseIcon,
  ClockIcon,
} from "@phosphor-icons/react"
import { CreateSectionHeader } from "../ui/CreateSectionHeader"
import { useImageStore } from "../../stores/useImageStore"
import DateAdjustButton from "./DateAdjustButton"

export default function DateTimeAdjuster() {
  // Images
  const selectedImage = useImageStore(
    (state) => state.images[state.selectedIndex!],
  )
  const setNewDateTimeOriginal = useImageStore(
    (state) => state.setNewDateTimeOriginal,
  )

  const { dateTimeOriginal, newDateTimeOriginal } = selectedImage

  if (!dateTimeOriginal || !newDateTimeOriginal) return null

  const dateTaken = new Date(newDateTimeOriginal)

  // Date difference in hours
  const dateDifference =
    (newDateTimeOriginal.getTime() - dateTimeOriginal.getTime()) /
    (1000 * 60 * 60)

  // Date adjustment
  function adjustDate(hours: number) {
    const adjustedDate = new Date(newDateTimeOriginal!)
    adjustedDate.setHours(adjustedDate.getHours() + hours)

    setNewDateTimeOriginal(adjustedDate)
  }

  function handleReset() {
    setNewDateTimeOriginal(dateTimeOriginal!)
  }

  return (
    <div className="w-full h-full min-h-0 bg-surface text-foreground rounded-md flex flex-col p-4 overflow-hidden">
      <CreateSectionHeader
        icon={ClockIcon}
        label="Date time adjustment"
        className="mb-4"
      />

      {/* Adjusted time + weekday */}
      <p className="text-xl font-semibold tracking-widest opacity-80 mb-3 ps-1.5">
        {dateDifference !== 0 && (
          <>
            ({dateDifference > 0 ? "+" : ""}
            {dateDifference}hrs)
          </>
        )}{" "}
        {dateTaken.toLocaleDateString("en-US", { weekday: "long" })}
      </p>

      {/* Date */}
      <div className="bg-foreground/10 rounded-md flex flex-col items-start gap-3 p-4 mb-2">
        <p className="text-4xl font-semibold tracking-widest">
          {dateTaken.getFullYear()}.
          {String(dateTaken.getMonth() + 1).padStart(2, "0")}.
          {String(dateTaken.getDate()).padStart(2, "0")}
        </p>
      </div>

      {/* Time */}
      <div className="bg-foreground/10 rounded-md flex items-center gap-3 p-4 mb-4">
        <p className="text-4xl font-semibold tracking-widest">
          {dateTaken.toLocaleTimeString("en-GB", { hour12: false })}
        </p>
      </div>

      {/* Adjuster */}
      <div className="w-full flex gap-4">
        <DateAdjustButton
          Icon={ClockCounterClockwiseIcon}
          label="-12h"
          onClick={() => adjustDate(-12)}
        />

        <DateAdjustButton
          Icon={ArrowsClockwiseIcon}
          label="Reset"
          onClick={handleReset}
        />

        <DateAdjustButton
          Icon={ClockClockwiseIcon}
          label="+12h"
          onClick={() => adjustDate(12)}
        />
      </div>
    </div>
  )
}
