import { GearIcon } from "@phosphor-icons/react"
import { createFileRoute, Link } from "@tanstack/react-router"

export const Route = createFileRoute("/")({ component: Home })

function Home() {
  return (
    <div className="p-8 text-fereground">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl text-surface font-black mb-8">
          Blauens Prints Backend
        </h1>

        <Link
          to="/settings"
          className="text-3xl hover:text-surface/75 transition-all duration-200 cursor-pointer"
        >
          <GearIcon weight="duotone" />
        </Link>
      </div>

      <div className="flex flex-row gap-4">
        <Link
          to="/images/create"
          className="bg-surface hover:bg-surface/75 text-foreground rounded-md px-4 py-2 transition-all duration-200 cursor-pointer"
        >
          <p className="text-lg">Create</p>
        </Link>

        <Link
          to="/images/update"
          className="bg-surface hover:bg-surface/75 text-foreground rounded-md px-4 py-2 transition-all duration-200 cursor-pointer"
        >
          <p className="text-lg">Update</p>
        </Link>

        <Link
          to="/images/parse"
          className="bg-surface hover:bg-surface/75 text-foreground rounded-md px-4 py-2 transition-all duration-200 cursor-pointer"
        >
          <p className="text-lg">Text parser</p>
        </Link>
      </div>
    </div>
  )
}
