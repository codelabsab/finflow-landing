export interface BlogPost {
  slug: string
  title: string
  date: string
  description: string
  content: string
  author: {
    name: string
    avatar?: string
  }
} 