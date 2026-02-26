export interface Resource {
  id: string
  category: "individual" | "hospital" | "clinic" | "ngo" | "helpline" | "association"
  name: string
  type: string
  description: string
  contact: string
  location: string
  address: string
  website: string
  qualifications: string
  workplace: string
  source: string
}

const SHEET_ID = "1PfpZj01IsFEi_IgJhFS_S3RZW636bG9CMYHZPDkNm2I"
const SHEET_NAME = "resources"

export async function getResources(): Promise<Resource[]> {
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${SHEET_NAME}`

  const res = await fetch(url, { next: { revalidate: 60 } })
  const text = await res.text()

  const json = JSON.parse(text.substring(47, text.length - 2))
  const rows = json.table.rows ?? []

  return rows.map((row: any): Resource => {
    const c = row.c
    const val = (i: number) => c?.[i]?.v?.toString().trim() ?? ""

    return {
      id:             val(0),
      category:       val(1) as Resource["category"],
      name:           val(2),
      type:           val(3),
      description:    val(4),
      contact:        val(5),
      location:       val(6),
      address:        val(7),
      website:        val(8),
      qualifications: val(9),
      workplace:      val(10),
      source:         val(11),
    }
  })
}