export type Material = {
  id: string
  title: string
  extractionStatus: string
  content?: string
  errorMessage?: string | null
}

export type MaterialSearchResult = {
  id: string
  title: string
  snippet: string
}
