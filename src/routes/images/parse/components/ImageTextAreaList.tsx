import { shutterSpeed } from "#/utils/image"
import { parseCameraInfo } from "#/utils/exif/camera/cameraName"

import ImageTextArea from "./ImageTextArea"
import { useImageStore } from "../../create/stores/useImageStore"

type Props = {
  isParsed: boolean
}

export default function ImageTextAreaList({ isParsed }: Props) {
  const images = useImageStore((state) => state.images)
  const selectedIndex = useImageStore((state) => state.selectedIndex)

  if (!isParsed) return null

  return (
    <div className="w-full grid grid-cols-5 gap-2">
      {images.map((image, index) => {
        const number = image.number
        const description = image.description ?? ""

        const date = image.newDateTimeOriginal ?? image.dateTimeOriginal

        const formattedDate = date
          ? `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, "0")}.${String(date.getDate()).padStart(2, "0")} · ${date.toTimeString().slice(0, 8)}`
          : ""

        const cameraNames = parseCameraInfo({
          cameraName: image.cameraName,
          cameraModel: image.cameraModel,
          lensModel: image.lensModel,
        })

        let camera = `${cameraNames.cameraName ?? ""} ${cameraNames.cameraModel ?? ""}`

        if (cameraNames.lensModel) {
          camera += ` + ${cameraNames.lensModel}`
        }

        const focalLengthString =
          cameraNames.lensModel?.split("mm")[0].split(" ").pop() ?? ""

        let exposure = ""

        if (focalLengthString.includes("-")) {
          exposure = `${image.shotFocalLength}mm, `
        }

        exposure += `${shutterSpeed(image.exposureTime!)}s`

        if (cameraNames.lensModel) {
          exposure += ` at f/${image.aperture}, ISO ${image.iso}`
        } else {
          exposure += ` at ISO ${image.iso}`
        }

        const text = [
          `${number} - ${description}`,
          "",
          `🕒 : ${formattedDate}`,
          "",
          `📷 : ${camera.trim()}`,
          `💡 : ${exposure}`,
          ...(image.flash ? ["⚡️ : Fired"] : []),
        ].join("\n")

        return (
          <ImageTextArea
            key={`${image.file.name}-${index}`}
            index={index}
            selected={selectedIndex == index}
            number={number}
            description={description}
            flash={image.flash}
            text={text}
          />
        )
      })}
    </div>
  )
}
