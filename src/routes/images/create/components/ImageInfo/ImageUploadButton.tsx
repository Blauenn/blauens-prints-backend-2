import { CloudArrowUpIcon } from "@phosphor-icons/react"

export default function ImageUploadButton() {
  return (
    <button className="relative bg-surface/25 hover:bg-surface/90 text-surface/90 hover:text-foreground border-2 border-foreground/25 rounded-full shadow-md p-6 transition-all duration-200 cursor-pointer">
      <CloudArrowUpIcon weight="duotone" className="text-5xl" />
    </button>
  )
}
