import { useEffect, useState, type RefObject } from "react"
import { createPortal } from "react-dom"
import { useCategoryNumberStore } from "#/routes/settings/stores/useCategoryNumberStore"
import { CaretDownIcon, CaretUpIcon, XCircleIcon } from "@phosphor-icons/react"

type Props = {
  anchorRef: RefObject<HTMLButtonElement | null>
  onClose: () => void
}

export default function CategoryNumberSettings({ anchorRef, onClose }: Props) {
  const categories = useCategoryNumberStore((state) => state.categories)
  const setStartingNumber = useCategoryNumberStore(
    (state) => state.setStartingNumber,
  )

  const [position, setPosition] = useState({ top: 0, right: 0 })

  useEffect(() => {
    function updatePosition() {
      const rect = anchorRef.current?.getBoundingClientRect()

      if (!rect) return

      setPosition({
        top: rect.bottom + 8,
        right: window.innerWidth - rect.right,
      })
    }

    updatePosition()

    window.addEventListener("resize", updatePosition)
    window.addEventListener("scroll", updatePosition, true)

    return () => {
      window.removeEventListener("resize", updatePosition)
      window.removeEventListener("scroll", updatePosition, true)
    }
  }, [anchorRef])

  return createPortal(
    <div
      style={{
        position: "fixed",
        top: position.top,
        right: position.right,
      }}
      className="z-999 w-80 bg-surface text-foreground rounded-md shadow-xl border border-foreground/10 p-4"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold">Starting numbers</h2>

        <button
          onClick={onClose}
          className="text-xl hover:text-foreground/75 transition-all cursor-pointer"
        >
          <XCircleIcon weight="fill" />
        </button>
      </div>

      <p className="text-sm opacity-60 mb-4">
        Set the default starting number for each category.
      </p>

      {/* Categories */}
      <div className="flex flex-col gap-3 max-h-80 overflow-y-auto">
        {categories.map((category) => (
          <div key={category.id} className="bg-foreground/10 rounded-md p-3">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold">{category.categoryName}</h3>

              <div className="flex items-center gap-2">
                {/* Number input */}
                <input
                  type="number"
                  min={0}
                  value={category.startingNumber}
                  onChange={(event) =>
                    setStartingNumber({
                      ...category,
                      startingNumber: Math.max(0, Number(event.target.value)),
                    })
                  }
                  className="w-20 bg-foreground text-surface rounded-md px-3 py-1.5 text-right outline-none no-number-arrows"
                />

                {/* Arrows */}
                <div className="flex flex-col items-center translate-y-1">
                  <button
                    onClick={() =>
                      setStartingNumber({
                        ...category,
                        startingNumber: category.startingNumber + 1,
                      })
                    }
                    className="text-xl hover:text-foreground/75 transition-all duration-200 cursor-pointer"
                  >
                    <CaretUpIcon weight="duotone" />
                  </button>

                  <button
                    onClick={() =>
                      setStartingNumber({
                        ...category,
                        startingNumber: Math.max(
                          0,
                          category.startingNumber - 1,
                        ),
                      })
                    }
                    className="text-xl hover:text-foreground/75 -translate-y-2 transition-all duration-200 cursor-pointer"
                  >
                    <CaretDownIcon weight="duotone" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>,
    document.body,
  )
}
