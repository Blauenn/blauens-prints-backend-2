export function shutterSpeed(exposureTime: number): string {
  if (exposureTime >= 1) {
    return `${exposureTime}`
  }

  const denominator = Math.round(1 / exposureTime)

  return `1/${denominator}`
}
