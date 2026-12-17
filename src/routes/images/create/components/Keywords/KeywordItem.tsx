import { useImageStore } from "../../stores/useImageStore"

type Props = {
  keyword: string
}

export default function KeywordItem({ keyword }: Props) {
  // Image
  const removeKeyword = useImageStore((state) => state.removeKeyword)

  return (
    <button
      onClick={() => removeKeyword(keyword)}
      className="bg-foreground hover:bg-foreground/25 text-primary hover:text-foreground/50 rounded-md flex items-center self-stretch px-3 py-1.5 transition-all duration-200 cursor-pointer"
    >
      <p className="text-sm text-start">{keyword}</p>
    </button>
  )
}
