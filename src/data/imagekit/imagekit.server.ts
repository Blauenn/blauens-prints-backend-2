import ImageKit from "@imagekit/nodejs"

const privateKey = process.env.IMAGEKIT_PRIVATE_KEY

if (!privateKey) {
  throw new Error("IMAGEKIT_PRIVATE_KEY is missing")
}

const imageKit = new ImageKit({
  privateKey,
})

export function getImageKitAuthentication() {
  return imageKit.helper.getAuthenticationParameters()
}
