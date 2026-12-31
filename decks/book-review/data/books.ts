import library from './books.json'

export interface Book {
  title: string
  desc?: string
  author?: string
  publishYear?: string
  /** File name in public/books */
  thumb?: string
  amazon?: string
  audible?: string
}

export interface Category {
  heading: string
  groups: Record<string, Book[]>
}

const categories = library as Record<string, Category>

export function getGroup(path: string): Book[] {
  const [category, group] = path.split('/')
  const books = categories[category]?.groups[group]
  if (!books) throw new Error(`No book group "${path}" in data/books.json`)
  return books
}

export function findBook(title: string): Book {
  for (const { groups } of Object.values(categories)) {
    const book = Object.values(groups).flat().find(b => b.title === title)
    if (book) return book
  }
  throw new Error(`No book titled "${title}" in data/books.json`)
}
