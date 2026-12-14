import { Categories } from "#/constants/categories";
import { getImages, images as imageData } from "#/data/images";
import { convertToLocalTime } from "#/functions/date";
import { getCameraBrandColor } from "#/functions/images";
import { formatShutterSpeed } from "#/functions/numbers";
import type { ImageRecord } from "#/types/Image";
import {
  ArchiveIcon,
  BookBookmarkIcon,
  CalendarIcon,
  CameraIcon,
  CaretLeftIcon,
  ClockIcon,
  HashIcon,
  ImageIcon,
  LightbulbIcon,
  LightningIcon,
  LightningSlashIcon,
  ListNumbersIcon,
  PencilIcon,
  SlidersIcon,
  TrashIcon,
  XCircleIcon,
} from "@phosphor-icons/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/images/update")({
  component: RouteComponent,
});

function RouteComponent() {
  const [images, setImages] = useState<ImageRecord[]>([]);
  const [imageSearch, setImageSearch] = useState<string>("");

  const filteredImages = images.toSorted((a, b) => {
    return a.id - b.id;
  });

  useEffect(() => {
    async function loadImages() {
      await getImages();
      setImages([...imageData]);
    }

    loadImages();
  }, []);

  return (
    <div className="p-8">
      <Link to="/" className="text-2xl font-bold">
        <div className="flex flex-row items-center gap-2">
          <CaretLeftIcon size={32} weight="bold" />
          <h1 className="text-2xl font-bold">Return</h1>
        </div>
      </Link>

      <div className="section-box h-full flex flex-col gap-8 mt-8">
        <div
          className={`field flex items-center gap-2 ${Categories[1].focus_within}`}
        >
          <input
            placeholder="Search images..."
            value={imageSearch}
            onChange={(event) => {
              setImageSearch(event.target.value);
            }}
            className="flex-1 outline-none"
          />

          <button
            type="button"
            onClick={() => {}}
            className="cursor-pointer opacity-50 hover:text-red-400 hover:opacity-100 transition-all duration-100"
          >
            <XCircleIcon size={20} />
          </button>
        </div>

        <table className="images-table border border-gray-200">
          <thead>
            <tr>
              {/* Image ID (DB) */}
              <th className="w-14">
                <div>
                  <HashIcon size={20} weight="bold" />
                </div>
              </th>

              {/* Image thumbnail */}
              <th className="w-32">
                <div>
                  <ImageIcon size={20} weight="duotone" />
                </div>
              </th>

              {/* Category + image number */}
              <th className="max-w-30">
                <div>
                  <ArchiveIcon size={20} />
                  <ListNumbersIcon size={20} />
                </div>
              </th>

              {/* Camera + lens information */}
              <th className="max-w-54">
                <div>
                  <CameraIcon size={20} weight="duotone" />
                </div>
              </th>

              {/* Exposure */}
              <th colSpan={5}>
                <div>
                  <LightbulbIcon size={20} weight="duotone" />
                </div>
              </th>

              {/* Datetime original*/}
              <th>
                <div>
                  <CalendarIcon size={20} weight="duotone" />
                  <ClockIcon size={20} weight="duotone" />
                </div>
              </th>

              {/* Keywords */}
              <th>
                <div>
                  <BookBookmarkIcon size={20} weight="duotone" />
                </div>
              </th>

              {/* Row buttons */}
              <th>
                <div>
                  <SlidersIcon size={20} weight="duotone" />
                </div>
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredImages.map((image) => {
              const date = convertToLocalTime(image.datetimeOriginal);

              return (
                <tr key={image.id}>
                  {/* Image ID (DB) */}
                  <td className="text-end font-semibold">{image.id}</td>

                  {/* Image thumbnail */}
                  <td>
                    {image.thumbnailUrl ? (
                      <img className="rounded-md" src={image.thumbnailUrl} />
                    ) : (
                      <p className="text-xs opacity-50">No image</p>
                    )}
                  </td>

                  {/* Category + image number */}
                  <td className="w-32">
                    <p
                      className={`font-semibold ${Categories[image.categoryId - 1].color}`}
                    >
                      {Categories[image.categoryId - 1].name_short} -{" "}
                      {image.number}
                    </p>
                  </td>

                  {/* Camera + lens information */}
                  <td>
                    <p
                      className={`text-start font-semibold mb-1
			${getCameraBrandColor(image.cameraName)}
			`}
                    >
                      {image.cameraName} {image.cameraModel}
                    </p>
                    <p className="text-start text-sm opacity-50">
                      {image.lensModel}
                    </p>
                  </td>

                  {/* Exposure - exposure time */}
                  <td className="w-16">
                    <p>
                      {image.exposureTime
                        ? `${formatShutterSpeed(image.exposureTime)}s`
                        : "-"}
                    </p>
                  </td>

                  {/* Exposure - aperture */}
                  <td className="w-16">
                    <p>{image.aperture ? `f/${image.aperture}` : "-"}</p>
                  </td>

                  {/* Exposure - ISO */}
                  <td className="w-24">
                    <p className="text-wrap">ISO {image.iso}</p>
                  </td>

                  {/* Exposure - focal length */}
                  <td className="w-24">
                    <p className="text-wrap">
                      {image.shotFocalLength
                        ? `${image.shotFocalLength}mm`
                        : "-"}
                    </p>
                  </td>

                  {/* Exposure - flash */}
                  <td className="w-10">
                    <div className="flex items-center justify-center">
                      {image.flash ? (
                        <LightningIcon
                          size={20}
                          weight="duotone"
                          className="text-yellow-600"
                        />
                      ) : (
                        <LightningSlashIcon
                          size={20}
                          weight="duotone"
                          className="opacity-25"
                        />
                      )}
                    </div>
                  </td>

                  {/* Date + time */}
                  <td className="w-16">
                    <p className="text-start">
                      {date.year}.{date.month}.{date.day}
                    </p>
                    <p className="text-start">
                      {date.hour}:{date.minute}:{date.second}
                    </p>
                  </td>

                  {/* Keywords */}
                  <td className="max-w-42">
                    <p className="text-start text-sm line-clamp-4">
                      {image.keywords.join(", ")}
                    </p>
                  </td>

                  {/* Row buttons*/}
                  <td className="w-16">
                    <div className="button border border-gray-200 hover:bg-blue-400 hover:text-white hover:border-transparent mb-2">
                      <PencilIcon size={20} weight="duotone" />
                    </div>

                    <div className="button border border-gray-200 hover:bg-red-400 hover:text-white hover:border-transparent">
                      <TrashIcon size={20} weight="duotone" />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
