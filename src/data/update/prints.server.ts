import {
  asc,
  sql,
  eq,
  desc,
  and,
  or,
  ilike,
  exists,
  notInArray,
} from "drizzle-orm"

import { db } from "#/db"
import {
  categories,
  images,
  people,
  printJobs,
  printLabs,
} from "../../../drizzle/schema"
import { copyrightSkip, photographerSkip } from "#/constants/update/search"

// TODO: Normarlize keywords after fetching.
// changing &amp; to a normal &

export type PrintSummary = {
  image: {
    id: number
    filename: string
    imageUrl: string
    thumbnailUrl: string | null
    width: number | null
    height: number | null
    number: number | null
    keywords: string[] | null
    photographer: string | null
    copyright: string | null
    datetimeOriginal: string | null
  }
  category: {
    id: number
    name: string
  }
  printJobs: {
    printJob: {
      personId: number
      deliveredAt: string | null
    }
    person: {
      facebook: string | null
      instagram: string | null
    }
  }[]
}

export async function getPrints(
  page: number = 1,
  existingIds: number[],
  searchQuery: string = "",
  sortBy: string[],
  descending: boolean,
) {
  const pageSize = 30
  const offset = (page - 1) * pageSize
  const searchTerms = searchQuery.trim().split(/\s+/).filter(Boolean)

  const printPeople = sql<PrintSummary["printJobs"]>`
    json_agg(
      json_build_object(
        'printJob', json_build_object(
          'personId', ${printJobs.personId},
          'deliveredAt', ${printJobs.deliveredAt}
        ),
        'person', json_build_object(
          'facebook', ${people.facebook},
          'instagram', ${people.instagram}
        )
      )
    )
  `

  const skipPhotographer = searchTerms.some((term) =>
    photographerSkip.some((skip) => term.includes(skip)),
  )

  const skipCopyright = searchTerms.some((term) =>
    copyrightSkip.some((skip) => term.includes(skip)),
  )

  const searchCondition = searchTerms.length
    ? and(
        ...searchTerms.map((term) => {
          const pattern = `%${term}%`

          return or(
            ilike(categories.name, pattern),
            sql`${images.number}::text ILIKE ${pattern}`,
            // If the search term contains nawee, skip the photographer and copyright lookup
            ...(!skipPhotographer ? [ilike(images.photographer, pattern)] : []),
            ...(!skipCopyright ? [ilike(images.copyright, pattern)] : []),
            ilike(images.filename, pattern),
            sql`array_to_string(${images.keywords}, ' ') ILIKE ${pattern}`,
            exists(
              db
                .select({ id: printJobs.id })
                .from(printJobs)
                .innerJoin(people, eq(printJobs.personId, people.id))
                .where(
                  and(
                    eq(printJobs.imageId, images.id),
                    or(
                      ilike(people.facebook, pattern),
                      ilike(people.instagram, pattern),
                    ),
                  ),
                ),
            ),
          )
        }),
      )
    : undefined

  return db
    .select({
      image: {
        id: images.id,
        filename: images.filename,
        imageUrl: images.imageUrl,
        thumbnailUrl: images.thumbnailUrl,
        width: images.width,
        height: images.height,
        number: images.number,
        keywords: images.keywords,
        photographer: images.photographer,
        copyright: images.copyright,
        datetimeOriginal: images.datetimeOriginal,
      },
      category: {
        id: categories.id,
        name: categories.name,
      },
      printJobs: printPeople,
    })
    .from(printJobs)
    .innerJoin(images, eq(printJobs.imageId, images.id))
    .innerJoin(categories, eq(images.categoryId, categories.id))
    .innerJoin(people, eq(printJobs.personId, people.id))
    .where(
      and(
        existingIds.length > 0 ? notInArray(images.id, existingIds) : undefined,
        searchCondition,
      ),
    )
    .groupBy(images.id, categories.id)
    .orderBy(
      ...(sortBy.includes("person") && !sortBy.includes("dateTaken")
        ? [
            descending
              ? desc(sql`MIN(LEAST(${people.facebook}, ${people.instagram}))`)
              : asc(sql`MIN(LEAST(${people.facebook}, ${people.instagram}))`),
          ]
        : [
            sortBy.includes("dateTaken")
              ? descending
                ? desc(images.datetimeOriginal)
                : asc(images.datetimeOriginal)
              : desc(images.datetimeOriginal),
          ]),
      desc(images.id),
    )
    .limit(pageSize)
    .offset(offset)
}

export type PrintJobDetails = {
  printJob: typeof printJobs.$inferSelect
  person: typeof people.$inferSelect
  printLab: typeof printLabs.$inferSelect | null
  deliveredToPerson: {
    id: number
    facebook: string | null
    facebookHandle: string | null
    instagram: string | null
  } | null
}

export async function getPrintDetails(imageId: number) {
  const deliveredToPerson = db
    .select({
      id: people.id,
      facebook: people.facebook,
      facebookHandle: people.facebookHandle,
      instagram: people.instagram,
    })
    .from(people)
    .as("delivered_to_person")

  const printJobsWithRelations = sql<PrintJobDetails[]>`
    json_agg(
      json_build_object(
        'printJob', json_build_object(
          'id', ${printJobs.id},
          'printLabId', ${printJobs.printLabId},
          'size', ${printJobs.size},
          'paperType', ${printJobs.paperType},
          'sentToLabAt', ${printJobs.sentToLabAt},
          'receivedFromLabAt', ${printJobs.receivedFromLabAt},
          'deliveredAt', ${printJobs.deliveredAt},
	  'deliveredTo', ${printJobs.deliveredTo}
        ),
        'person', json_build_object(
          'id', ${people.id},
          'facebook', ${people.facebook},
          'facebookHandle', ${people.facebookHandle},
          'instagram', ${people.instagram}
        ),
	'deliveredToPerson', CASE
	    WHEN ${deliveredToPerson.id} IS NULL THEN NULL
	    ELSE json_build_object(
		'id', ${deliveredToPerson.id},
		'facebook', ${deliveredToPerson.facebook},
		'facebookHandle', ${deliveredToPerson.facebookHandle},
		'instagram', ${deliveredToPerson.instagram}
	    )
	END,
        'printLab', CASE
          WHEN ${printLabs.id} IS NOT NULL
          THEN to_jsonb(${printLabs})
          ELSE NULL
        END
      )
    )
  `

  const [result] = await db
    .select({
      image: images,
      printJobs: printJobsWithRelations,
    })
    .from(printJobs)
    .innerJoin(images, eq(printJobs.imageId, images.id))
    .innerJoin(people, eq(printJobs.personId, people.id))
    .leftJoin(printLabs, eq(printJobs.printLabId, printLabs.id))
    .leftJoin(
      deliveredToPerson,
      eq(printJobs.deliveredTo, deliveredToPerson.id),
    )
    .where(eq(printJobs.imageId, imageId))
    .groupBy(images.id)

  return {
    image: {
      ...result.image,
    },
    printJobs: result.printJobs,
  }
}
