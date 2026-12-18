export type People = {
  id: number
  facebook: string | null
  facebookHandle: string | null
  instagram: string | null
}

export type AddPersonToDBData = {
  value: string
  addingInstagram: boolean
}

export type UpdatePersonData = {
  id: number
  facebook?: string | null
  facebookHandle?: string | null
  instagram?: string | null
}
