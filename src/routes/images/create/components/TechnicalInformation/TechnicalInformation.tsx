import {
  ApertureIcon,
  CameraIcon,
  CopyrightIcon,
  FileTextIcon,
  FrameCornersIcon,
  LightbulbIcon,
  LightningIcon,
  LightningSlashIcon,
  MountainsIcon,
  SlidersIcon,
  TimerIcon,
} from "@phosphor-icons/react"
import { CreateSectionHeader } from "../ui/CreateSectionHeader"
import { useImageStore } from "../../stores/useImageStore"
import InformationLine from "./InformationLine"
import HorizontalLine from "#/components/ui/HorizontalLine"
import { shutterSpeed } from "#/utils/image"

export default function TechnicalInformation() {
  // Images
  const selectedImage = useImageStore(
    (state) => state.images[state.selectedIndex!],
  )

  const {
    cameraName,
    cameraModel,
    lensModel,
    iso,
    exposureTime,
    aperture,
    shotFocalLength,
    flash,
    fileName,
    width,
    height,
    photographer,
    copyright,
  } = selectedImage

  return (
    <div className="w-full h-full min-h-0 bg-surface text-foreground rounded-md flex flex-col p-4 overflow-hidden">
      <CreateSectionHeader
        icon={SlidersIcon}
        label="Technical information"
        className="mb-4"
      />

      <div className="flex flex-col gap-2">
        {/* Camera information */}
        <div>
          <div className="flex items-center gap-3 opacity-50 font-semibold mb-2">
            <CameraIcon weight="duotone" className="text-xl" />
            <p className="text-sm">Camera + lens</p>
          </div>

          <div className="flex flex-col gap-1 opacity-90">
            <p className="text-lg font-black">
              {cameraName} {cameraModel}
            </p>
            {lensModel != "----" && (
              <p className="text-sm font-semibold">{lensModel}</p>
            )}
          </div>
        </div>

        <HorizontalLine className="my-3" />

        {/* ISO */}
        <InformationLine
          Icon={LightbulbIcon}
          label="Sensitivity"
          value={`ISO ${iso}`}
        />

        {/* Exposure time */}
        <InformationLine
          Icon={TimerIcon}
          label="Exposure time"
          value={`${shutterSpeed(Number(exposureTime))}s`}
        />

        {/* Aperture */}
        <InformationLine
          Icon={ApertureIcon}
          label="Aperture"
          value={aperture ? `f/${aperture}` : "N/A"}
        />

        {/* Focal length */}
        <InformationLine
          Icon={MountainsIcon}
          label="Focal length"
          value={shotFocalLength ? `${shotFocalLength}mm` : "N/A"}
        />

        {/* Flash */}
        <InformationLine
          Icon={flash ? LightningIcon : LightningSlashIcon}
          iconClassName={flash ? "text-yellow-400" : ""}
          label="Flash"
          value={flash ? "Fired" : "Not fired"}
        />

        <HorizontalLine className="my-3" />

        {/* File name */}
        <InformationLine
          Icon={FileTextIcon}
          label="File name"
          value={`${fileName}`}
        />

        {/* Size */}
        <InformationLine
          Icon={FrameCornersIcon}
          label="Size"
          value={`${width}x${height}px`}
        />

        <HorizontalLine className="my-3" />

        {/* Photographer */}
        <InformationLine
          Icon={CameraIcon}
          label="Photographer"
          value={`${photographer}`}
        />

        {/* Copyright */}
        <InformationLine
          Icon={CopyrightIcon}
          label="Copyright"
          value={`${copyright}`}
          className="mb-2"
        />
      </div>
    </div>
  )
}
