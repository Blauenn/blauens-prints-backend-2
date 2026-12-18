import type { People } from "#/types/People"
import {
  ArrowFatUpIcon,
  ClockCounterClockwiseIcon,
  EnvelopeIcon,
  FrameCornersIcon,
  PrinterIcon,
  ScrollIcon,
  UserCircleIcon,
} from "@phosphor-icons/react"
import PrintJobSelect from "./PrintJobSelect"
import PrintJobDatePicker from "./PrintJobDatePicker"
import { ArrowFatDownIcon } from "@phosphor-icons/react/dist/ssr"
import { usePeople } from "#/data/create/people/usePeople"
import { usePrintLabs } from "#/data/create/printLabs/usePrintLabs"
import { useImageStore } from "../../stores/useImageStore"
import { useEffect } from "react"
import { usePreviousPrintJobStore } from "../../stores/usePreviousPrintJobStore"

type Props = {
  person: People
}

export default function PrintJobPerson({ person }: Props) {
  // Images
  const printJob = useImageStore((state) =>
    state.images[state.selectedIndex!].printJobs.find(
      (job) => job.personId === person.id,
    ),
  )
  const upsertPrintJob = useImageStore((state) => state.upsertPrintJob)

  // Person
  const { data: people = [] } = usePeople()
  // Print labs
  const { data: printLabs = [] } = usePrintLabs()

  // Date fields
  const setPreviousDate = usePreviousPrintJobStore(
    (state) => state.setPreviousDate,
  )

  const paperSizeOptions = ["2x3", "4x6", "A4", "A3"].map((size) => ({
    label: size,
    value: size,
  }))

  const paperTypeOptions = ["Matte", "Satin", "Glossy"].map((size) => ({
    label: size,
    value: size,
  }))

  function onSentToLabClear() {
    upsertPrintJob(person.id, {
      sentToLabAt: null,
      receivedFromLabAt: null,
      deliveredAt: null,
      deliveredTo: person.id,
    })

    setPreviousDate("sentToLabAt", null)
    setPreviousDate("receivedFromLabAt", null)
    setPreviousDate("deliveredAt", null)
  }

  function onReceivedFromLabClear() {
    upsertPrintJob(person.id, {
      receivedFromLabAt: null,
      deliveredAt: null,
      deliveredTo: person.id,
    })

    setPreviousDate("receivedFromLabAt", null)
    setPreviousDate("deliveredAt", null)
  }

  function onDeliveredAtClear() {
    upsertPrintJob(person.id, {
      deliveredAt: null,
      deliveredTo: person.id,
    })

    setPreviousDate("deliveredAt", null)
  }

  // Hydrate fields
  useEffect(() => {
    if (!printJob) {
      upsertPrintJob(person.id, {})
    }
  }, [printJob, person.id, upsertPrintJob])

  return (
    <div className="bg-foreground/10 rounded-md p-4">
      <div className="flex items-center justify-between gap-2 mb-4">
        <p className="text-xl font-semibold">
          {person.facebook || person.instagram}
        </p>

        <button
          onClick={() => {
            const { previousDates } = usePreviousPrintJobStore.getState()

            upsertPrintJob(person.id, {
              sentToLabAt: previousDates.sentToLabAt,
              receivedFromLabAt: previousDates.receivedFromLabAt,
              deliveredAt: previousDates.deliveredAt,
            })
          }}
          className="text-2xl text-foreground/80 hover:text-foreground/50 transition-all duration-200 cursor-pointer"
        >
          <ClockCounterClockwiseIcon weight="bold" />
        </button>
      </div>

      <div className="flex flex-col gap-2 mb-4">
        {/* Print lab */}
        <PrintJobSelect
          Icon={PrinterIcon}
          label="Print lab"
          options={printLabs.map((printLab) => ({
            label: printLab.name,
            value: printLab.id,
          }))}
          value={printJob?.printLabId!}
          onChange={(value) =>
            upsertPrintJob(person.id, {
              printLabId: value ? Number(value) : null,
            })
          }
        />
      </div>

      <div className="w-full flex items-center gap-4 mb-4">
        {/* Paper size */}
        <PrintJobSelect
          Icon={FrameCornersIcon}
          label="Paper size"
          options={paperSizeOptions}
          value={printJob?.size!}
          onChange={(value) => upsertPrintJob(person.id, { size: value })}
        />

        {/* Paper type */}
        <PrintJobSelect
          Icon={ScrollIcon}
          label="Paper type"
          options={paperTypeOptions}
          value={printJob?.paperType!}
          onChange={(value) => upsertPrintJob(person.id, { paperType: value })}
        />
      </div>

      <div className="flex items-center gap-4 mb-4">
        {/* Sent date */}
        <PrintJobDatePicker
          Icon={ArrowFatUpIcon}
          label="Sent"
          value={printJob?.sentToLabAt ?? null}
          onChange={(value) => {
            upsertPrintJob(person.id, { sentToLabAt: value })
            setPreviousDate("sentToLabAt", value)
          }}
          onClear={onSentToLabClear}
        />

        {/* Received date */}
        <PrintJobDatePicker
          disabled={printJob?.sentToLabAt == null}
          Icon={ArrowFatDownIcon}
          label="Received"
          value={printJob?.receivedFromLabAt ?? null}
          onChange={(value) => {
            upsertPrintJob(person.id, { receivedFromLabAt: value })
            setPreviousDate("receivedFromLabAt", value)
          }}
          onClear={onReceivedFromLabClear}
        />
      </div>

      <div className="flex items-center gap-4">
        {/* Delivered date */}
        <PrintJobDatePicker
          disabled={printJob?.receivedFromLabAt == null}
          Icon={EnvelopeIcon}
          label="Delivered"
          value={printJob?.deliveredAt ?? null}
          onChange={(value) => {
            upsertPrintJob(person.id, { deliveredAt: value })
            setPreviousDate("deliveredAt", value)
          }}
          onClear={onDeliveredAtClear}
        />

        {/* Delivered to */}
        <PrintJobSelect
          disabled={printJob?.deliveredAt == null}
          Icon={UserCircleIcon}
          label="Delivered to"
          options={people.map((person) => ({
            label:
              person.facebook !== null ? person.facebook : person.instagram!,
            value: person.id,
          }))}
          value={printJob?.deliveredTo ?? person.id}
          onChange={(value) =>
            upsertPrintJob(person.id, {
              deliveredTo: Number(value),
            })
          }
        />
      </div>
    </div>
  )
}
