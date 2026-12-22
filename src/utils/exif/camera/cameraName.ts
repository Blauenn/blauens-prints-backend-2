import { romanNumerals } from "#/constants/numbers"
import { sigmaDesignation } from "#/constants/lens"

import { parseSigmaLens } from "./lensName"

type CameraInfo = {
  cameraName?: string
  cameraModel?: string
  lensModel?: string
}

function hasSigmaDesignation(lensModel: string) {
  return sigmaDesignation.some((designation) => lensModel.includes(designation))
}

// Sony
function parseSonyLens(lensModel: string): string {
  if (lensModel === "----") {
    return ""
  }

  if (lensModel.startsWith("FE ")) {
    return lensModel.replace(" F", " f/").replace("FE ", "").replace(" OSS", "")
  }

  if (hasSigmaDesignation(lensModel)) {
    return parseSigmaLens({ lensModel }).lensModel
  }

  return lensModel
}

function parseSonyCameraModel(cameraModel: string): string {
  if (!cameraModel.startsWith("ILCE-")) {
    return cameraModel
  }

  const prefix = "ɑ"

  const model = cameraModel.match(/^ILCE-(\d+)/)?.[1] ?? ""
  const lineup = cameraModel.match(/^ILCE-\d+([CRS])/)?.[1] ?? ""

  const mark = cameraModel.match(/M(\d+)/)?.[1] ?? ""
  const suffix = cameraModel.match(/M\d+([A-Z])$/)?.[1] ?? ""

  const formattedMark = mark ? (romanNumerals[Number(mark)] ?? mark) : ""

  return [`${prefix}${model}${lineup}`, formattedMark, suffix]
    .filter(Boolean)
    .join(" ")
}

function parseSony({ cameraModel, lensModel }: CameraInfo): CameraInfo {
  return {
    cameraName: "Sony",
    cameraModel: cameraModel ? parseSonyCameraModel(cameraModel) : cameraModel,
    lensModel: lensModel ? parseSonyLens(lensModel) : lensModel,
  }
}

// Canon
function parseCanonLens(lensModel: string): string {
  const newLensModel = lensModel.replace("RF", "")

  if (hasSigmaDesignation(newLensModel)) {
    return parseSigmaLens({ lensModel: newLensModel }).lensModel
  }

  return newLensModel
}

function parseCanon({ cameraModel, lensModel }: CameraInfo): CameraInfo {
  return {
    cameraName: "Canon",
    cameraModel: cameraModel?.replace("Canon ", "").replace("Mark ", ""),
    lensModel: lensModel ? parseCanonLens(lensModel) : lensModel,
  }
}

function parseNikon({ cameraModel, lensModel }: CameraInfo): CameraInfo {
  let newCameraModel = cameraModel

  if (cameraModel) {
    const [model, mark] = cameraModel.split("_")
    const newModel = model.replace("NIKON", "").trim()

    newCameraModel = mark
      ? `${newModel} ${romanNumerals[Number(mark)] ?? mark}`
      : newModel
  }

  return {
    cameraName: "Nikon",
    cameraModel: newCameraModel,
    lensModel: lensModel ? parseNikonLens(lensModel) : lensModel,
  }
}

function parseNikonLens(lensModel: string): string {
  return lensModel.replace("NIKKOR Z ", "")
}

// Main function
export function parseCameraInfo({
  cameraName,
  cameraModel,
  lensModel,
}: CameraInfo): CameraInfo {
  if (cameraName === "SONY") {
    return parseSony({ cameraModel, lensModel })
  }

  if (cameraName === "Canon") {
    return parseCanon({ cameraModel, lensModel })
  }

  if (cameraName === "NIKON CORPORATION") {
    return parseNikon({ cameraModel, lensModel })
  }

  return {
    cameraName,
    cameraModel,
    lensModel,
  }
}
