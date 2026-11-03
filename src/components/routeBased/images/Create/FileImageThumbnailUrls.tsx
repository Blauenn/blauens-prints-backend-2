import { updateSelectedImage } from "#/functions/images";
import type { ImportedImageData } from "#/types/Image";
import { ImageIcon, ImageSquareIcon } from "@phosphor-icons/react";

type Props = {
  selectedImage: ImportedImageData;
  setImages: React.Dispatch<React.SetStateAction<ImportedImageData[]>>;
  selectedIndex: number;
  className?: string;
};

export default function FileImageThumbnailUrls({
  selectedImage,
  setImages,
  selectedIndex,
  className,
}: Props) {
  return (
    <section
      className={`section-box flex flex-col h-full min-h-0 ${className}`}
    >
      <div className="flex-1 min-h-0 overflow-y-scroll flex flex-col gap-4">
        {/* Image URL */}
        <div className="flex-1 min-h-0 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <ImageIcon size={26} weight="duotone" />
            <h1 className="text-md font-bold">Image URL</h1>
          </div>
          <textarea
            placeholder="Image URL"
            value={selectedImage.imageUrl}
            className="field w-full resize-none"
            onChange={(event) => {
              updateSelectedImage(
                "imageUrl",
                event.target.value,
                setImages,
                selectedIndex,
              );
            }}
            rows={3}
          ></textarea>
        </div>

        {/* Thumbnail URL */}
        <div className="flex-1 min-h-0 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <ImageSquareIcon size={26} weight="duotone" />
            <h1 className="text-md font-bold">Thumbnail URL</h1>
          </div>
          <textarea
            placeholder="Thumbnail URL"
            value={selectedImage.thumbnailUrl}
            className="field w-full resize-none"
            onChange={(event) => {
              updateSelectedImage(
                "thumbnailUrl",
                event.target.value,
                setImages,
                selectedIndex,
              );
            }}
            rows={3}
          ></textarea>
        </div>
      </div>
    </section>
  );
}
