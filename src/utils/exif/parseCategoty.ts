import { getNextImageNumber } from "../images/getNextImageNumber"

type CategoryRule = {
  category: number
  terms: string[]
  matchVolume?: boolean
}

const defaultCategoryRules: CategoryRule[] = [
  { category: 1, terms: ["wiwi"] },
  {
    category: 2,
    terms: ["blauens meisterwerk"],
    matchVolume: true,
  },
  { category: 3, terms: ["non-bm", "non-bm-prints", "non-bm prints"] },
  { category: 4, terms: ["four-legged friends", "four legged friends"] },
  { category: 6, terms: ["graduation", "graduation prints", "graduations"] },
]

export function parseCategory(
  keywords: string[],
  rules: CategoryRule[] = defaultCategoryRules,
) {
  const matchedRule = rules.find((rule) =>
    rule.terms.some((term) =>
      keywords.some((keyword) => {
        const normalizedKeyword = keyword.toLowerCase()

        if (!normalizedKeyword.includes(term.toLowerCase())) {
          return false
        }

        if (rule.matchVolume) {
          return /\(vol\.\s*\d+\)/.test(normalizedKeyword)
        }

        return true
      }),
    ),
  )

  const category = matchedRule?.category ?? 5

  return {
    category,
    number: getNextImageNumber(category),
  }
}
