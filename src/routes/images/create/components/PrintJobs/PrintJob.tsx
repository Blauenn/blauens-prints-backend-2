import type { People } from "#/types/People"
import type { PrintJob } from "#/types/Prints"
import {
  ArrowFatUpIcon,
  EnvelopeIcon,
  FrameCornersIcon,
  PrinterIcon,
  ScrollIcon,
  UserCircleIcon,
} from "@phosphor-icons/react"
import { useState } from "react"
import PrintJobSelect from "./PrintJobSelect"
import PrintJobDatePicker from "./PrintJobDatePicker"
import { ArrowFatDownIcon } from "@phosphor-icons/react/dist/ssr"
import { usePeople } from "#/data/create/people/usePeople"
import { usePrintLabs } from "#/data/create/printLabs/usePrintLabs"

type Props = {
  person: People
}

export default function PrintJob({ person }: Props) {
  // Person
  const { data: people = [] } = usePeople()
  // Print labs
  const { data: printLabs = [] } = usePrintLabs()

  const [printJob, setPrintJob] = useState<PrintJob>({
    personId: person.id,
    printLabId: 3,
    size: "4x6",
    paperType: "Satin",
    sentToLabAt: null,
    receivedFromLabAt: null,
    deliveredAt: null,
    deliveredTo: person.id,
  })

  const paperSizeOptions = ["2x3", "4x6", "A4", "A3"].map((size) => ({
    label: size,
    value: size,
  }))

  const paperTypeOptions = ["Matte", "Satin", "Glossy"].map((size) => ({
    label: size,
    value: size,
  }))

  function onSentToLabClear() {
    setPrintJob((prev) => ({
      ...prev,
      sentToLabAt: null,
      receivedFromLabAt: null,
      deliveredAt: null,
      deliveredTo: person.id,
    }))
  }

  function onReceivedFromLabClear() {
    setPrintJob((prev) => ({
      ...prev,
      receivedFromLabAt: null,
      deliveredAt: null,
      deliveredTo: person.id,
    }))
  }

  function onDeliveredAtClear() {
    setPrintJob((prev) => ({
      ...prev,
      deliveredAt: null,
      deliveredTo: person.id,
    }))
  }

  return (
    <div className="bg-foreground/10 rounded-md p-4">
      <p className="text-xl font-semibold mb-4">
        {person.facebook || person.instagram}
      </p>

      <div className="flex flex-col gap-2 mb-4">
        {/* Print lab */}
        <PrintJobSelect
          Icon={PrinterIcon}
          label="Print lab"
          options={printLabs.map((printLab) => ({
            label: printLab.name,
            value: printLab.id,
          }))}
          value={printJob.printLabId ?? ""}
          onChange={(value) =>
            setPrintJob((prev) => ({
              ...prev,
              printLabId: value ? Number(value) : null,
            }))
          }
        />
      </div>

      <div className="w-full flex items-center gap-4 mb-4">
        {/* Paper size */}
        <PrintJobSelect
          Icon={FrameCornersIcon}
          label="Paper size"
          options={paperSizeOptions}
          value={printJob.size}
          onChange={(value) =>
            setPrintJob((prev) => ({ ...prev, size: value }))
          }
        />

        {/* Paper type */}
        <PrintJobSelect
          Icon={ScrollIcon}
          label="Paper type"
          options={paperTypeOptions}
          value={printJob.paperType}
          onChange={(value) =>
            setPrintJob((prev) => ({ ...prev, paperType: value }))
          }
        />
      </div>

      <div className="flex items-center gap-4 mb-4">
        {/* Sent date */}
        <PrintJobDatePicker
          Icon={ArrowFatUpIcon}
          label="Sent to lab"
          value={printJob.sentToLabAt}
          onChange={(value) =>
            setPrintJob((prev) => ({ ...prev, sentToLabAt: value }))
          }
          onClear={onSentToLabClear}
        />

        {/* Recieved date */}
        <PrintJobDatePicker
          disabled={printJob.sentToLabAt == null}
          Icon={ArrowFatDownIcon}
          label="Received from lab"
          value={printJob.receivedFromLabAt}
          onChange={(value) =>
            setPrintJob((prev) => ({ ...prev, receivedFromLabAt: value }))
          }
          onClear={onReceivedFromLabClear}
        />
      </div>

      <div className="flex items-center gap-4">
        {/* Delivered date */}
        <PrintJobDatePicker
          disabled={printJob.receivedFromLabAt == null}
          Icon={EnvelopeIcon}
          label="Delivered"
          value={printJob.deliveredAt}
          onChange={(value) =>
            setPrintJob((prev) => ({ ...prev, deliveredAt: value }))
          }
          onClear={onDeliveredAtClear}
        />

        {/* Delivered to */}
        <PrintJobSelect
          disabled={
            printJob.sentToLabAt == null &&
            printJob.receivedFromLabAt == null &&
            printJob.deliveredAt == null
          }
          Icon={UserCircleIcon}
          label="Delivered to"
          options={[
            ...people.map((person) => ({
              label:
                person.facebook !== null ? person.facebook : person.instagram!,
              value: person.id,
            })),
          ]}
          value={printJob.deliveredTo ?? 0}
          onChange={(value) =>
            setPrintJob((prev) => ({
              ...prev,
              deliveredTo: Number(value),
            }))
          }
        />
      </div>
    </div>
  )
}
