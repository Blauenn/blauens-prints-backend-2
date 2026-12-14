import { Categories } from "#/constants/categories";
import type { ImportedImageData } from "#/types/Image";
import type { People } from "#/types/People";
import { XCircleIcon } from "@phosphor-icons/react";
import type React from "react";
import { useState } from "react";
import FilePeopleAddButton from "./FilePeopleAddButton";
import FilePeopleInformation from "./FilePeopleInformation";

type Props = {
  selectedImage: ImportedImageData;
  setImages: React.Dispatch<React.SetStateAction<ImportedImageData[]>>;
  selectedIndex: number;
  people: People[];
  setPeople: React.Dispatch<React.SetStateAction<People[]>>;
  peopleSearch: string;
  setPeopleSearch: React.Dispatch<React.SetStateAction<string>>;
  className?: string;
};

export default function FilePeople({
  selectedImage,
  setImages,
  selectedIndex,
  people,
  setPeople,
  peopleSearch,
  setPeopleSearch,
  className,
}: Props) {
  const [selectedPersonId, setSelectedPersonId] = useState<number | null>(null);
  const selectedPerson = people.find(
    (person) => person.id === selectedPersonId,
  );

  const filteredPeople = people
    .filter((person) => {
      const search = peopleSearch.toLowerCase();

      const name = (
        person.facebook ||
        person.facebookHandle ||
        person.instagram ||
        ""
      ).toLowerCase();

      const matchesSearch = name.includes(search);

      const isSelected = selectedImage.people.some(
        (selected) => selected.id === person.id,
      );

      return matchesSearch && !isSelected;
    })
    .toSorted((a, b) => {
      const nameA = a.facebook || a.facebookHandle || a.instagram || "";
      const nameB = b.facebook || b.facebookHandle || b.instagram || "";

      return nameA.localeCompare(nameB);
    });

  return (
    <div className={`flex flex-row gap-4 ${className}`}>
      {selectedPerson && (
        <FilePeopleInformation
          selectedIndex={selectedIndex}
          setImages={setImages}
          selectedImage={selectedImage}
          selectedPerson={selectedPerson}
          setSelectedPersonId={setSelectedPersonId}
          setPeople={setPeople}
        />
      )}

      <section
        className={`${selectedPerson ? "basis-3/5" : "basis-full"} section-box min-w-64`}
      >
        <div className="flex items-stretch gap-4 h-full">
          <div className="w-full flex flex-col justify-between">
            <div className="flex flex-col gap-4">
              <div
                className={`field flex items-center gap-2 ${className}
		    ${Categories[selectedImage.category - 1].focus_within}`}
              >
                <input
                  placeholder="Search people..."
                  value={peopleSearch}
                  onChange={(event) => {
                    setPeopleSearch(event.target.value);
                  }}
                  className="flex-1 outline-none"
                />

                <button
                  type="button"
                  onClick={() => setPeopleSearch("")}
                  className="cursor-pointer opacity-50 hover:text-red-400 hover:opacity-100 transition-all duration-100"
                >
                  <XCircleIcon size={20} />
                </button>
              </div>

              <div className="max-h-64 overflow-y-scroll flex flex-wrap gap-2 pb-4">
                <FilePeopleAddButton
                  setImages={setImages}
                  selectedIndex={selectedIndex}
                  setPeople={setPeople}
                  peopleSearch={peopleSearch}
                  unresolvedPeople={selectedImage.unresolvedPeople}
                />

                {selectedImage.people.map((person: People) => (
                  <div
                    key={person.id}
                    onClick={() => setSelectedPersonId(person.id)}
                    className={`button border text-white border-invisible hover:italic
			${Categories[selectedImage.category - 1].background}
			`}
                  >
                    <p>{person.facebook || person.instagram}</p>
                  </div>
                ))}

                {filteredPeople.map((person: People) => (
                  <div
                    key={person.id}
                    onClick={() => setSelectedPersonId(person.id)}
                    className={`button border 
			${Categories[selectedImage.category - 1].border_hover} 
			${
        selectedPersonId == person.id
          ? Categories[selectedImage.category - 1].border
          : "border-gray-200"
      }`}
                  >
                    <p>{person.facebook || person.instagram}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
