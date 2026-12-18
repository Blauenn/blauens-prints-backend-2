import { PlusCircleIcon, CloudArrowUpIcon } from "@phosphor-icons/react"
import SettingSectionHeader from "../../ui/SettingSectionHeader"
import { useCreateSettingsStore } from "#/routes/settings/stores/useCreateSettingsStore"
import CheckboxField from "#/components/ui/fields/CheckboxField"

export default function SettingCreatePage() {
  const restrictUploadWithoutImageUrls = useCreateSettingsStore(
    (state) => state.restrictUploadWithoutImageUrls,
  )

  const restrictUploadWithoutPrintJobs = useCreateSettingsStore(
    (state) => state.restrictUploadWithoutPrintJobs,
  )

  const setRestrictUploadWithoutImageUrls = useCreateSettingsStore(
    (state) => state.setRestrictUploadWithoutImageUrls,
  )

  const setRestrictUploadWithoutPrintJobs = useCreateSettingsStore(
    (state) => state.setRestrictUploadWithoutPrintJobs,
  )

  return (
    <div className="bg-surface text-foreground rounded-md p-5">
      <SettingSectionHeader
        Icon={PlusCircleIcon}
        label="Create page"
        description="Change behavior within the create page and its functions."
        className="mb-6"
      />

      <div>
        <SettingSectionHeader
          Icon={CloudArrowUpIcon}
          label="Uploads"
          className="mb-2"
        />

        <div className="flex flex-col gap-2">
          <CheckboxField
            label="Restrict upload if no image URLs are provided"
            checked={restrictUploadWithoutImageUrls}
            onChange={setRestrictUploadWithoutImageUrls}
          />

          <CheckboxField
            label="Restrict upload if no print jobs are provided"
            checked={restrictUploadWithoutPrintJobs}
            onChange={setRestrictUploadWithoutPrintJobs}
          />
        </div>
      </div>
    </div>
  )
}
