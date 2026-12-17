import { CaretDownIcon, CaretUpIcon } from "@phosphor-icons/react"

type Props = {
  categoryName: string
  startingNumber: number
  onChange: (value: number) => void
}

export default function SettingCategoryNumberSection({
  categoryName,
  startingNumber,
  onChange,
}: Props) {
  return (
    <div className="bg-foreground/10 rounded-md px-4 py-2.5">
      <div className="flex items-center justify-between gap-8">
        <h2 className="text-xl font-semibold">{categoryName}</h2>

        <div className="flex items-center gap-4">
          {/* Number input */}
          <input
            type="number"
            value={startingNumber}
            onChange={(event) => onChange(Number(event.target.value))}
            className="w-32 bg-foreground text-surface text-end text-2xl font-semibold rounded-md px-4 py-2 no-number-arrows"
          />

          {/* Arrows */}
          <div className="flex flex-col items-center translate-y-1">
            {/* +1 */}
            <button
              onClick={() => onChange(startingNumber + 1)}
              className="text-2xl hover:text-foreground/75 transition-all duration-200 cursor-pointer"
            >
              <CaretUpIcon weight="duotone" />
            </button>

            {/* -1 */}
            <button
              onClick={() => onChange(Math.max(0, startingNumber - 1))}
              className="text-2xl hover:text-foreground/75 transition-all duration-200 cursor-pointer"
            >
              <CaretDownIcon weight="duotone" className="-translate-y-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
