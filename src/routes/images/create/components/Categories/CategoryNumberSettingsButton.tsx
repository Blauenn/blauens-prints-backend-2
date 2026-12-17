import { GearIcon } from "@phosphor-icons/react"
import { useRef, useState } from "react"
import CategoryNumberSettings from "./CategoryNumberSettings"

export default function CategoryNumberSettingsButton() {
  const [showNumberSettings, setShowNumberSettings] = useState(false)
  const settingsButtonRef = useRef<HTMLButtonElement>(null)

  return (
    <>
      <button
        ref={settingsButtonRef}
        onClick={() => setShowNumberSettings((prev) => !prev)}
        className="text-2xl hover:text-foreground/75 transition-all duration-200 cursor-pointer"
      >
        <GearIcon weight="duotone" />
      </button>

      {showNumberSettings && (
        <CategoryNumberSettings
          anchorRef={settingsButtonRef}
          onClose={() => setShowNumberSettings(false)}
        />
      )}
    </>
  )
}
