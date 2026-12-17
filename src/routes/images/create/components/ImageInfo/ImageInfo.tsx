import Categories from "../Categories/Categories"
import DateTimeAdjuster from "../DateTimeAdjuster/DateTimeAdjuster"
import ImageKit from "../Images/ImageKit"
import ImagePreview from "../Images/ImagePreview"
import Keywords from "../Keywords/Keywords"
import PeopleSelector from "../PeopleSelector/PeopleSelector"
import PrintJobs from "../PrintJobs/PrintJobs"
import TechnicalInformation from "../TechnicalInformation/TechnicalInformation"
import ImageUploadButton from "./ImageUploadButton"

export default function ImageInfo() {
  return (
    <div className="relative flex flex-col gap-4">
      {/* Upload button */}
      <div className="fixed bottom-8 right-8">
        <ImageUploadButton />
      </div>

      <div className="h-87.5 flex gap-4">
        {/* Image preview */}
        <div className="flex-1 flex items-center justify-center min-w-0">
          <ImagePreview />
        </div>

        {/* ImageKit */}
        <div className="basis-[20%] min-w-0">
          <ImageKit />
        </div>

        {/* Categories and numbers */}
        <div className="basis-[30%] min-w-0">
          <Categories />
        </div>

        {/* Keywords */}
        <div className="basis-[20%] min-w-0">
          <Keywords />
        </div>
      </div>

      <div className="h-128 min-h-0 flex items-stretch gap-4 overflow-hidden">
        {/* Print jobs */}
        <div className="basis-[25%] min-w-0">
          <PrintJobs />
        </div>

        {/* People */}
        <div className={`flex-1 min-w-0`}>
          <PeopleSelector />
        </div>

        {/* Date time adjuster */}
        <div className="basis-[18%] min-w-0">
          <DateTimeAdjuster compact={true} />
        </div>
      </div>

      <div className="h-128 flex gap-4">
        {/* Technical information */}
        <div className="basis-[40%] min-w-0">
          <TechnicalInformation />
        </div>
      </div>
    </div>
  )
}
