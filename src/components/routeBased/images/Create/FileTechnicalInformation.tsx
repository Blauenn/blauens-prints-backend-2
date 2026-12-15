import { formatShutterSpeed } from "#/functions/numbers"
import type { ImportedImageData } from "#/types/Image"
import {
  ApertureIcon,
  CameraIcon,
  CaretDownIcon,
  CaretUpIcon,
  ClockCounterClockwiseIcon,
  ClockIcon,
  CopyrightIcon,
  FrameCornersIcon,
  LightbulbIcon,
  LightningIcon,
  LightningSlashIcon,
  MountainsIcon,
  TimerIcon,
} from "@phosphor-icons/react"
import InformationLine from "./InformationLine"
import { useImagePreviewUrls } from "#/hooks/images/useImagePreviewUrls"

type Props = {
  selectedImage: ImportedImageData | null
  setImages: React.Dispatch<React.SetStateAction<ImportedImageData[]>>
  selectedIndex: number
  className?: string
}

export default function FileTechnicalInformation({
  selectedImage,
  setImages,
  selectedIndex,
  className,
}: Props) {
  if (!selectedImage) return null

  const [imageUrl] = useImagePreviewUrls(
    selectedImage.imageUrl ? [] : [selectedImage.file],
  )

  const staticDisplayValues = [
    {
      icon: LightbulbIcon,
      label: "Sensitivity",
      value:
        selectedImage.iso != null
          ? `ISO ${String(selectedImage.iso)}`
          : undefined,
    },
    {
      icon: TimerIcon,
      label: "Shutter",
      value: selectedImage.exposureTime
        ? `${formatShutterSpeed(Number(selectedImage.exposureTime))}s`
        : undefined,
    },
    {
      icon: ApertureIcon,
      label: "Aperture",
      value: selectedImage.aperture ? `f/${selectedImage.aperture}` : undefined,
    },
    {
      icon: MountainsIcon,
      label: "Focal length",
      value: selectedImage.shotFocalLength
        ? `${selectedImage.shotFocalLength}mm`
        : undefined,
    },
    {
      icon: selectedImage.flash ? LightningIcon : LightningSlashIcon,
      label: "Flash",
      value: selectedImage.flash ? "Fired" : "Did not fire",
    },
    {
      icon: FrameCornersIcon,
      label: "Size",
      value: `${selectedImage.width}x${selectedImage.height}`,
    },
    {
      icon: CameraIcon,
      label: "Photographer",
      value: selectedImage.photographer || undefined,
    },
    {
      icon: CopyrightIcon,
      label: "Copyright",
      value: selectedImage.copyright || undefined,
    },
  ]

  const dateDifference =
    selectedImage?.newDate && selectedImage.dateTimeOriginal
      ? (selectedImage.newDate.getTime() -
          selectedImage.dateTimeOriginal.getTime()) /
        3600000
      : null

  function adjustDateTime(hours: number) {
    setImages((current) =>
      current.map((image, index) => {
        if (index !== selectedIndex) return image

        if (hours === 0) {
          return {
            ...image,
            newDate: image.dateTimeOriginal,
          }
        }

        if (!image.newDate) return image

        const newDate = new Date(image.newDate)
        newDate.setTime(newDate.getTime() + hours * 3600000)

        return {
          ...image,
          newDate,
        }
      }),
    )
  }

  const verticalImage =
    (selectedImage?.height ?? 0) > (selectedImage?.width ?? 0)

  return (
    <section
      className={`flex flex-row items-start gap-6 rounded-md bg-surface p-4 text-foreground ${className ?? ""}`}
    >
      <div className="basis-[30%]">
        <img
          src={selectedImage.imageUrl || imageUrl}
          alt={selectedImage.fileName}
          className={`w-full rounded-md ${
            verticalImage ? "w-full" : "md:w-88"
          }`}
        />
      </div>

      <div className="basis-[70%] flex w-full flex-col gap-4 py-2">
        <div>
          <h1 className="mb-2 text-2xl font-bold">{selectedImage.fileName}</h1>
          <p className="text-md opacity-50">
            {selectedImage.cameraName} · {selectedImage.cameraModel}
          </p>
          <p className="text-md opacity-50">{selectedImage.lensModel}</p>
        </div>

        <div className="mb-2 flex flex-col gap-2">
          <InformationLine icon={ClockIcon} label="Captured date">
            <div className="flex flex-row items-center gap-2">
              {dateDifference !== null && dateDifference !== 0 && (
                <p
                  className={`font-semibold ${
                    dateDifference > 0 ? "text-green-400" : "text-red-400"
                  }`}
                >
                  ({dateDifference > 0 ? "+" : ""}
                  {dateDifference}hr)
                </p>
              )}

              <p className="text-right">
                {selectedImage.newDate?.toLocaleString() ?? "No date available"}
              </p>

              <div className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => adjustDateTime(12)}
                  aria-label="Add 12 hours"
                  className="cursor-pointer transition-colors hover:text-green-400"
                >
                  <CaretUpIcon weight="duotone" className="text-lg" />
                </button>

                <button
                  type="button"
                  onClick={() => adjustDateTime(0)}
                  aria-label="Reset captured date"
                  className="cursor-pointer transition-colors hover:text-blue-400"
                >
                  <ClockCounterClockwiseIcon
                    weight="duotone"
                    className="text-lg"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => adjustDateTime(-12)}
                  aria-label="Subtract 12 hours"
                  className="cursor-pointer transition-colors hover:text-red-400"
                >
                  <CaretDownIcon weight="duotone" className="text-lg" />
                </button>
              </div>
            </div>
          </InformationLine>

          {staticDisplayValues.map((item) => (
            <InformationLine
              icon={item.icon}
              key={item.label}
              label={item.label}
            >
              <p className={!item.value ? "italic opacity-25" : ""}>
                {item.value ?? "undefined"}
              </p>
            </InformationLine>
          ))}
        </div>
      </div>
    </section>
  )
}
