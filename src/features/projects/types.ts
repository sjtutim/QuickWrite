export type Project = {
  id: string
  name: string
  description?: string | null
  templateId?: string | null
  styleId?: string | null
  materialIds?: string[]
  templateTitle?: string | null
  styleTitle?: string | null
}
