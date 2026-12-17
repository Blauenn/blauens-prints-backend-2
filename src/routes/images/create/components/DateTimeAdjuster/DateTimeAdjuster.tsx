import {
  ArrowsClockwiseIcon,
  CalendarIcon,
  ClockClockwiseIcon,
  ClockCounterClockwiseIcon,
  ClockIcon,
} from "@phosphor-icons/react"
import { CreateSectionHeader } from "../ui/CreateSectionHeader"
import { useImageStore } from "../../stores/useImageStore"
import DateAdjustButton from "./DateAdjustButton"

type Props = {
  compact?: boolean
}

export default function DateTimeAdjuster({ compact = false }: Props) {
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

      {/* Date and time */}
      <div className={`flex flex-col ${compact ? "gap-2" : "gap-3"} mb-4`}>
        {/* Weekday + difference */}
        <div className="flex items-center justify-between px-1">
          <p
            className={`${compact ? "text-sm" : "text-base"} font-semibold opacity-70`}
          >
            {dateTaken.toLocaleDateString("en-US", { weekday: "long" })}
          </p>

          {dateDifference !== 0 && (
            <p className="text-xs font-semibold text-primary">
              {dateDifference > 0 ? "+" : ""}
              {dateDifference} hours
            </p>
          )}
        </div>

        {/* Date */}
        <div
          className={`bg-foreground/10 rounded-md flex items-center justify-between ${compact ? "p-3" : "p-4"}`}
        >
          <p
            className={`${compact ? "text-2xl" : "text-4xl"} font-bold tracking-widest`}
          >
            {dateTaken.getFullYear()}.
            {String(dateTaken.getMonth() + 1).padStart(2, "0")}.
            {String(dateTaken.getDate()).padStart(2, "0")}
          </p>
          <CalendarIcon
            weight="duotone"
            className={`${compact ? "text-xl" : "text-3xl"} opacity-40`}
          />
        </div>

        {/* Time */}
        <div
          className={`bg-foreground/10 rounded-md flex items-center justify-between ${compact ? "px-3 py-2" : "p-4"}`}
        >
          <p
            className={`${compact ? "text-2xl" : "text-4xl"} font-bold tracking-widest tabular-nums`}
          >
            {dateTaken.toLocaleTimeString("en-GB", { hour12: false })}
          </p>
          <ClockIcon
            weight="duotone"
            className={`${compact ? "text-xl" : "text-3xl"} opacity-40`}
          />
        </div>
      </div>

      {/* Adjuster */}
      <div
        className={`w-full flex ${compact ? "flex-col-reverse gap-2" : "flex-row gap-4"}`}
      >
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
