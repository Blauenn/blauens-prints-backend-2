type SigmaLens = {
  lensModel: string
}

export function parseSigmaLens({ lensModel }: SigmaLens): SigmaLens {
  const focalLength = lensModel.match(/(\d+)mm/)?.[1] ?? ""
  const aperture = lensModel.match(/F([^\s]+)/)?.[1] ?? ""
  const suffix = lensModel.includes("Art") ? "Art" : ""

  const newLensModel = [
    "Sigma",
    focalLength ? `${focalLength}mm` : "",
    aperture ? `f/${aperture}` : "",
    suffix,
  ]
    .filter(Boolean)
    .join(" ")

  return {
    lensModel: newLensModel,
  }
}
