import { useState } from "react";
import {
  CheckCircleIcon,
  PlusCircleIcon,
  XCircleIcon,
} from "@phosphor-icons/react";
import type { ImportedImageData } from "#/types/Image";

type Props = {
  setImages: React.Dispatch<React.SetStateAction<ImportedImageData[]>>;
  selectedIndex: number;
};

export default function FileKeywordAddButtonField({
  setImages,
  selectedIndex,
}: Props) {
  const [addingKeyword, setAddingKeyword] = useState(false);
  const [value, setValue] = useState("");

  function handleAddKeyword() {
    const keyword = value.trim();

    if (!keyword) return;

    setImages((current) =>
      current.map((image, index) =>
        index === selectedIndex
          ? {
              ...image,
              newKeywords: image.newKeywords.includes(keyword)
                ? image.newKeywords
                : [...image.newKeywords, keyword],
            }
          : image,
      ),
    );

    setValue("");
    setAddingKeyword(false);
  }

  return addingKeyword ? (
    <div className="field flex items-center gap-4 border border-gray-200">
      <div className="flex gap-2">
        <button type="button" onClick={() => setAddingKeyword(false)}>
          <XCircleIcon
            size={22}
            className="button-icon hover:text-red-400"
            weight="duotone"
          />
        </button>

        <button type="button" onClick={handleAddKeyword}>
          <CheckCircleIcon
            size={22}
            className="button-icon hover:text-green-400"
            weight="duotone"
          />
        </button>
      </div>

      <input
        autoFocus
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") handleAddKeyword();
          if (event.key === "Escape") setAddingKeyword(false);
        }}
        placeholder="Adding keyword..."
        className="flex-1 outline-none"
      />
    </div>
  ) : (
    <button
      type="button"
      onClick={() => setAddingKeyword(true)}
      className="button flex flex-row gap-2 justify-start items-center border border-gray-200 hover:text-green-400 hover:border-green-400"
    >
      <PlusCircleIcon size={22} weight="duotone" className="button-icon" />
      <span className="italic">Add keyword</span>
    </button>
  );
}
