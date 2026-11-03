import {
  AtIcon,
  CheckCircleIcon,
  FacebookLogoIcon,
  InstagramLogoIcon,
  MinusCircleIcon,
  PencilIcon,
  PencilSlashIcon,
  PlusCircleIcon,
  XCircleIcon,
} from "@phosphor-icons/react";
import InformationLine from "./InformationLine";
import React, { useState, type SetStateAction } from "react";
import type { People } from "#/types/People";
import { updatePerson } from "#/data/people";
import { Categories } from "#/constants/categories";
import type { ImportedImageData } from "#/types/Image";

type Props = {
  selectedIndex: number;
  setImages: React.Dispatch<React.SetStateAction<ImportedImageData[]>>;
  selectedImage: ImportedImageData;
  selectedPerson: People;
  setSelectedPersonId: React.Dispatch<SetStateAction<number | null>>;
  setPeople: React.Dispatch<SetStateAction<People[]>>;
};

export default function FilePeopleInformation({
  selectedIndex,
  setImages,
  selectedImage,
  selectedPerson,
  setSelectedPersonId,
  setPeople,
}: Props) {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);

  const [personDraft, setPersonDraft] = useState({
    facebook: "",
    facebook_handle: "",
    instagram: "",
  });

  const isPersonAdded = selectedPerson
    ? selectedImage?.people.some((person) => person.id === selectedPerson.id)
    : false;

  async function handleSavePerson() {
    if (!selectedPerson) return;

    setIsUpdating(true);
    try {
      const updatedPerson = await updatePerson({
        id: selectedPerson.id,
        facebook: personDraft.facebook,
        facebookHandle: personDraft.facebook_handle,
        instagram: personDraft.instagram,
      });

      // Update the people list and trigger a re-render
      setPeople((currentPeople) =>
        currentPeople.map((person) =>
          person.id === updatedPerson.id ? updatedPerson : person,
        ),
      );

      // Keep the updated person selected
      setSelectedPersonId(updatedPerson.id);

      // Sync the draft with the saved values
      setPersonDraft({
        facebook: updatedPerson.facebook ?? "",
        facebook_handle: updatedPerson.facebookHandle ?? "",
        instagram: updatedPerson.instagram ?? "",
      });

      setIsUpdating(false);
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update person:", error);
    }
  }
  return (
    <div className="relative basis-2/5 self-stretch">
      <section
        className={`section-box ${isEditing && "border-yellow-400"} h-full flex flex-col gap-4`}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex gap-4">
            <XCircleIcon
              onClick={() => {
                setSelectedPersonId(0);
              }}
              size={26}
              weight="duotone"
              className={`opacity-50 hover:opacity-100 cursor-pointer transition-all duration-100`}
            />
          </div>

          <div className="flex gap-4">
            {isEditing ? (
              <>
                <CheckCircleIcon
                  onClick={() => {
                    if (!isUpdating) {
                      handleSavePerson();
                    }
                  }}
                  size={26}
                  weight="duotone"
                  className={`${isUpdating ? "opacity-10" : "opacity-50 hover:opacity-100 hover:text-green-400 cursor-pointer transition-all duration-100"}`}
                />
                <PencilSlashIcon
                  onClick={() => {
                    setPersonDraft({
                      facebook: "",
                      facebook_handle: "",
                      instagram: "",
                    });
                    setIsEditing(false);
                  }}
                  size={26}
                  weight="duotone"
                  className="opacity-100 text-yellow-400 hover:text-red-400 cursor-pointer transition-all duration-100"
                />
              </>
            ) : (
              <PencilIcon
                onClick={() => {
                  setPersonDraft({
                    facebook: selectedPerson.facebook ?? "",
                    facebook_handle: selectedPerson.facebookHandle ?? "",
                    instagram: selectedPerson.instagram ?? "",
                  });
                  setIsEditing(true);
                }}
                size={26}
                weight="duotone"
                className="opacity-50 hover:opacity-100 hover:text-yellow-400 cursor-pointer transition-all duration-100"
              />
            )}
          </div>
        </div>
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <InformationLine label="Facebook" icon={FacebookLogoIcon}>
              {isEditing ? (
                <input
                  value={personDraft.facebook}
                  onChange={(event) =>
                    setPersonDraft((current) => ({
                      ...current,
                      facebook: event.target.value,
                    }))
                  }
                  className="text-end border-b border-gray-400"
                />
              ) : selectedPerson.facebook ? (
                <p>{selectedPerson.facebook}</p>
              ) : (
                <em className="opacity-50">None</em>
              )}
            </InformationLine>

            <InformationLine label="Facebook handle" icon={AtIcon}>
              {isEditing ? (
                <input
                  value={personDraft.facebook_handle}
                  onChange={(event) =>
                    setPersonDraft((current) => ({
                      ...current,
                      facebook_handle: event.target.value,
                    }))
                  }
                  className="text-end border-b border-gray-400"
                />
              ) : selectedPerson.facebookHandle ? (
                <p>{selectedPerson.facebookHandle}</p>
              ) : (
                <em className="opacity-50">None</em>
              )}
            </InformationLine>

            <InformationLine label="Instagram" icon={InstagramLogoIcon}>
              {isEditing ? (
                <input
                  value={personDraft.instagram}
                  onChange={(event) =>
                    setPersonDraft((current) => ({
                      ...current,
                      instagram: event.target.value,
                    }))
                  }
                  className="text-end border-b border-gray-400"
                />
              ) : selectedPerson.instagram ? (
                <p>{selectedPerson.instagram}</p>
              ) : (
                <em className="opacity-50">None</em>
              )}
            </InformationLine>
          </div>
          <div>
            <em className="font-semibold opacity-50">
              TODO: Add an image related to this person. Show 1-3 images.
            </em>
          </div>
        </div>
      </section>

      <button
        type="button"
        onClick={() => {
          if (!selectedPerson) return;

          setImages((currentImages) =>
            currentImages.map((image, index) => {
              if (index !== selectedIndex) return image;

              const alreadyAdded = image.people.some(
                (person) => person.id === selectedPerson.id,
              );

              return {
                ...image,
                people: alreadyAdded
                  ? image.people.filter(
                      (person) => person.id !== selectedPerson.id,
                    )
                  : [...image.people, selectedPerson],
              };
            }),
          );
        }}
        className={`absolute bottom-4 right-4 z-10 button shadow-xl rounded-full bg-gray-200/50 text-gray-500 p-4 group
    ${selectedImage ? Categories[selectedImage.category - 1].background_hover : ""}
  `}
      >
        {isPersonAdded ? (
          <MinusCircleIcon
            size={32}
            weight="duotone"
            className="group-hover:text-white"
          />
        ) : (
          <PlusCircleIcon
            size={32}
            weight="duotone"
            className="group-hover:text-white"
          />
        )}
      </button>
    </div>
  );
}
