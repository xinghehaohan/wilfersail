export interface Heading {
  tag: string
  text: string
}

export interface PageContent {
  slug: string
  path: string
  headings: Heading[]
  body: string
  images: string[]
}
