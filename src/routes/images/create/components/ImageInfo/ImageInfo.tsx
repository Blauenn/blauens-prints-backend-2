import { useImageStore } from "../../stores/useImageStore"
import Categories from "../Categories/Categories"
import DateTimeAdjuster from "../DateTimeAdjuster/DateTimeAdjuster"
import Keywords from "../Keywords/Keywords"
import PeopleSelector from "../PeopleSelector/PeopleSelector"
import PrintJobs from "../PrintJobs/PrintJobs"
import TechnicalInformation from "../TechnicalInformation/TechnicalInformation"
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

      <div className="flex gap-4">
        {/* Image preview */}
        <div className="basis-[40%] min-w-0">
          <ImagePreview />
        </div>

        {/* Technical information */}
        <div className="basis-[30%] min-w-0">
          <TechnicalInformation />
        </div>

        {/* Date time adjuster */}
        <div className="basis-[15%] min-w-0">
          <DateTimeAdjuster compact={true} />
        </div>
      </div>

      {/* People */}
      <div className="h-128 min-h-0 flex items-stretch gap-4 overflow-hidden">
        <div className="basis-[65%] min-w-0">
          <PeopleSelector />
        </div>

        {selectedImage && selectedImage.people.length > 0 && (
          <div className="basis-[35%] min-w-0">
            <PrintJobs />
          </div>
        )}
      </div>

      <div className="flex gap-4">
        {/* Categories and numbers */}
        <div className="basis-[30%] min-w-0">
          <Categories />
        </div>
      </div>

      {/* Image keywords */}
      <div className="h-80 min-h-0 flex items-stretch gap-4 overflow-hidden">
        <div className="basis-[40%] min-w-0">
          <Keywords />
        </div>
      </div>
    </div>
  )
}
