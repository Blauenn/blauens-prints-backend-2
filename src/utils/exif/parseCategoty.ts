import { getNextImageNumber } from "../images/getNextImageNumber"

const categoryMap: Record<string, number> = {
  randoms: 5,
  "four-legged friends": 4,
  "non-bm-prints": 3,
  wiwi: 1,
}

export function parseCategory(keywords: string[]) {
  let category = 1

  for (const keyword of keywords) {
    const normalizedKeyword = keyword.toLowerCase()

    if (/^blauens meisterwerk \(vol\.\d+\)$/.test(normalizedKeyword)) {
      category = 2
      break
    }

    const mappedCategory = categoryMap[normalizedKeyword]

    if (mappedCategory !== undefined) {
      category = mappedCategory
      break
    }
  }

  return {
    category,
    number: getNextImageNumber(category),
  }
}
