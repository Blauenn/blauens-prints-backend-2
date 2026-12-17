import { createServerFn } from "@tanstack/react-start"
import { getImageKitAuthentication } from "./imagekit.server"

export const getImageKitAuth = createServerFn({
  method: "GET",
}).handler(() => {
  return getImageKitAuthentication()
})
