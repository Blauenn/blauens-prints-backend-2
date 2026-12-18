import { CaretLeftIcon } from "@phosphor-icons/react"
import { createFileRoute, Link } from "@tanstack/react-router"
import SettingCategoryNumber from "./components/Settings/CategoryNumber/SettingCategoryNumber"
import SettingCreatePage from "./components/Settings/CreatePage/SettingCreatePage"

export const Route = createFileRoute("/settings/")({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      {/* Navbar */}
      <nav className="fixed z-50 w-full bg-surface text-foreground p-4">
        <div className="flex items-center justify-between py-4">
          {/* Header */}
          <Link
            to="/"
            className="text-xl font-semibold hover:text-foreground/75 flex items-center gap-4 transition-all duration-200 cursor-pointer"
          >
            <CaretLeftIcon weight="bold" />
            <p>Return</p>
          </Link>
        </div>
      </nav>

      <div className="pt-6 px-48">
        <div className="mt-28">
          <h1 className="text-3xl font-bold mb-8">Settings</h1>

          <div className="flex gap-4">
            {/* Default starting number */}
            <div className="basis-[40%] min-w-0">
              <SettingCategoryNumber />
            </div>

            {/* Create page */}
            <div className="basis-[60%] min-w-0">
              <SettingCreatePage />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
