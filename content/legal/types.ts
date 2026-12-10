export type LegalBlock =
  | { kind: 'h2'; id: string; text: string }
  | { kind: 'p'; text: string }
  | { kind: 'ul'; items: string[] }

export type LegalDocument = {
  title: string
  meta: string[]
  blocks: LegalBlock[]
}
