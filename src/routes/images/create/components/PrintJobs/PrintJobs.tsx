import { PrinterIcon } from "@phosphor-icons/react"
import { useImageStore } from "../../stores/useImageStore"
import { CreateSectionHeader } from "../ui/CreateSectionHeader"
import PrintJobPerson from "./PrintJobPerson"

export default function PrintJobs() {
  // Images
  const selectedImage = useImageStore(
    (state) => state.images[state.selectedIndex!],
  )

  return (
    <div className="h-full min-h-0 bg-surface text-foreground rounded-md flex flex-col overflow-hidden p-4">
      <CreateSectionHeader
        icon={PrinterIcon}
        label="Print Jobs"
        className="mb-4"
      />

      <div className="flex-1 min-h-0 overflow-y-auto">
        {selectedImage.people.length > 0 ? (
          <div className="w-full flex flex-col gap-4">
            {selectedImage.people.map((person) => (
              <PrintJobPerson key={person.id} person={person} />
            ))}
          </div>
        ) : (
          <div className="bg-foreground/10 text-foreground rounded-md w-full flex flex-col gap-4 p-4">
            <p className="text-lg font-semibold opacity-50">No print jobs</p>
          </div>
        )}
      </div>
    </div>
  )
}
