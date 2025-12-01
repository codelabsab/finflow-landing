export interface NewsPost {
  slug: string
  title: string
  description: string
  date: string
  author: {
    name: string
    avatar?: string
  }
  content: string
} 