import { PrinterIcon } from "@phosphor-icons/react"
import { useImageStore } from "../../stores/useImageStore"
import { CreateSectionHeader } from "../ui/CreateSectionHeader"
import PrintJobPerson from "./PrintJob"

export default function PrintJobs() {
  // Images
  const selectedImage = useImageStore(
    (state) => state.images[state.selectedIndex!],
  )

  return (
    <div className="bg-surface text-foreground rounded-md p-4">
      <CreateSectionHeader
        icon={PrinterIcon}
        label="Print Jobs"
        className="mb-4"
      />

      <div className="grid grid-cols-3">
        {selectedImage.people.map((person) => (
          <PrintJobPerson key={person.id} person={person} />
        ))}
      </div>
    </div>
  )
}
