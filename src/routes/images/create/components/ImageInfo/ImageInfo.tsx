import { useImageStore } from "../../stores/useImageStore"
import Keywords from "../Keywords/Keywords"
import PeopleSelector from "../PeopleSelector/PeopleSelector"
import PrintJobs from "../PrintJobs/PrintJobs"
import ImagePreview from "./ImagePreview"
import ImageUploadButton from "./ImageUploadButton"

export default function ImageInfo() {
  // Images
  const selectedImage = useImageStore(
    (state) => state.images[state.selectedIndex!],
  )

  return (
    <div className="relative flex flex-col gap-4">
      {/* Upload button */}
      <div className="fixed bottom-8 right-8">
        <ImageUploadButton />
      </div>

      {/* Image keywords */}
      <Keywords />

      {/* Image preview 
      <div className="w-[128px]">
        <ImagePreview />
      </div>

      {/* Print labs */}
      {selectedImage && selectedImage.people.length > 0 && <PrintJobs />}

      {/* People */}
      <div className="basis-[70%]">
        <PeopleSelector />
      </div>
    </div>
  )
}
