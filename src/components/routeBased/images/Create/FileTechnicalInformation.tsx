import { formatShutterSpeed } from "#/functions/numbers";
import type { ImportedImageData } from "#/types/Image";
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
} from "@phosphor-icons/react";
import InformationLine from "./InformationLine";

type Props = {
  selectedImage: ImportedImageData;
  setImages: React.Dispatch<React.SetStateAction<ImportedImageData[]>>;
  selectedIndex: number;
  className?: string;
};

export default function FileTechnicalInformation({
  selectedImage,
  setImages,
  selectedIndex,
  className,
}: Props) {
  const staticDisplayValues = [
    {
      icon: FrameCornersIcon,
      label: "Resolution",
      value: `${selectedImage.width}x${selectedImage.height}`,
    },
    {
      icon: MountainsIcon,
      label: "Focal length",
      value: selectedImage.shotFocalLength
        ? `${selectedImage.shotFocalLength}mm`
        : "undefined",
    },
    {
      icon: LightbulbIcon,
      label: "ISO",
      value: String(selectedImage.iso),
    },
    {
      icon: ApertureIcon,
      label: "Aperture",
      value: selectedImage.aperture
        ? `f/${selectedImage.aperture}`
        : "undefined",
    },
    {
      icon: TimerIcon,
      label: "Shutter",
      value: formatShutterSpeed(Number(selectedImage.exposureTime)) + "s",
    },
    {
      icon: selectedImage.flash ? LightningIcon : LightningSlashIcon,
      label: "Flash",
      value: selectedImage.flash ? "Fired" : "Did not fire",
    },
    {
      icon: CameraIcon,
      label: "Photographer",
      value: selectedImage.photographer,
    },
    {
      icon: CopyrightIcon,
      label: "Copyright",
      value: selectedImage.copyright,
    },
  ];

  const dateDifference =
    (selectedImage.newDate - selectedImage.dateTimeOriginal) / 3600000;

  function adjustDateTime(hours: number) {
    setImages((current) =>
      current.map((image, index) => {
        if (index !== selectedIndex) return image;

        if (hours === 0) {
          return {
            ...image,
            newDate: image.dateTimeOriginal,
          };
        }

        const newDate = new Date(image.newDate);
        newDate.setHours(newDate.getHours() + hours);

        return {
          ...image,
          newDate,
        };
      }),
    );
  }

  let horizontalImage = false;
  if (selectedImage?.width > selectedImage?.height) {
    horizontalImage = true;
  }

  return (
    <section
      className={`section-box flex flex-row gap-8 items-start ${className}`}
    >
      <img
        src={
          selectedImage.imageUrl
            ? selectedImage.imageUrl
            : URL.createObjectURL(selectedImage.file)
        }
        className={`w-full rounded-xl shadow-md 
	    ${horizontalImage ? "md:w-[352px]" : "md:w-[256px]"}`}
      />

      <div className="flex flex-col gap-4 w-full">
        <div>
          <h1 className="text-2xl font-bold mb-2">{selectedImage.fileName}</h1>
          <p className="text-md opacity-50">
            {selectedImage.cameraName} · {selectedImage.cameraModel}
          </p>
          <p className="text-md opacity-50">{selectedImage.lensModel}</p>
        </div>

        <div className="flex flex-col gap-2 mb-2">
          <InformationLine icon={ClockIcon} label="Captured date">
            <div className="flex flex-row items-center gap-2">
              {dateDifference !== 0 &&
                (dateDifference > 0 ? (
                  <p className={`font-semibold text-green-400`}>
                    (+{dateDifference}hr)
                  </p>
                ) : (
                  <p className={`font-semibold text-red-400`}>
                    ({dateDifference}hr)
                  </p>
                ))}
              <p className="text-right">
                {selectedImage.newDate?.toLocaleString()}
              </p>
              <div className="flex flex-col items-center">
                <CaretUpIcon
                  size={18}
                  weight="duotone"
                  className="hover:text-green-400 translate-y-1"
                  onClick={() => adjustDateTime(12)}
                />
                <ClockCounterClockwiseIcon
                  size={18}
                  weight="duotone"
                  className="hover:text-blue-400"
                  onClick={() => {
                    adjustDateTime(0);
                  }}
                />
                <CaretDownIcon
                  size={18}
                  weight="duotone"
                  className="hover:text-red-400 -translate-y-1"
                  onClick={() => adjustDateTime(-12)}
                />
              </div>
            </div>
          </InformationLine>

          {staticDisplayValues.map((item) => (
            <InformationLine
              icon={item.icon}
              key={item.label}
              label={item.label}
            >
              <p
                className={item.value == "undefined" ? "opacity-25 italic" : ""}
              >
                {item.value}
              </p>
            </InformationLine>
          ))}
        </div>
      </div>
    </section>
  );
}
